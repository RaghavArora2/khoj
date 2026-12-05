"use client";

export function LogoutButton() {
  return (
    <button
      type="button"
      className="text-muted hover:text-bone"
      onClick={async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        window.location.href = "/";
      }}
    >
      Log out
    </button>
  );
}
