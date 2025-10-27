import StatusBadge from "../StatusBadge";

export default function StatusBadgeExample() {
  return (
    <div className="flex gap-2">
      <StatusBadge status="optimal" />
      <StatusBadge status="warning" />
      <StatusBadge status="critical" />
    </div>
  );
}
