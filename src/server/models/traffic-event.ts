import { Schema, model, models, type InferSchemaType, type Model, type Types } from "mongoose";

const trafficEventSchema = new Schema(
  {
    surface: { type: String, enum: ["ghar", "v1", "console"], required: true, index: true },
    path: { type: String, required: true },
    method: { type: String, required: true },
    status: { type: Number, required: true },
    latencyMs: { type: Number, required: true },
    query: { type: String, default: "" },
    actorType: { type: String, enum: ["anonymous", "user", "key", "admin"], required: true },
    actorLabel: { type: String, required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", index: true },
    keyPrefix: { type: String, default: "" },
    ipHash: { type: String, default: "" },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

trafficEventSchema.index({ createdAt: -1 });
trafficEventSchema.index({ createdAt: 1 }, { expireAfterSeconds: 60 * 60 * 24 * 14 });

export type TrafficEventDoc = InferSchemaType<typeof trafficEventSchema> & {
  userId?: Types.ObjectId;
};

export const TrafficEvent: Model<TrafficEventDoc> =
  (models.TrafficEvent as Model<TrafficEventDoc>) ||
  model<TrafficEventDoc>("TrafficEvent", trafficEventSchema);
