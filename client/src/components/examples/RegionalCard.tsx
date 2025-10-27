import RegionalCard from "../RegionalCard";

export default function RegionalCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <RegionalCard
        region="Northeast"
        locationCount={12}
        status="optimal"
        laborCost="$54,200"
        budgetPercent={92}
        staffCount={364}
        alerts="3 overtime risks"
      />
      <RegionalCard
        region="Southeast"
        locationCount={10}
        status="warning"
        laborCost="$48,750"
        budgetPercent={96}
        staffCount={298}
        alerts="1 violation, 1 tardiness"
      />
      <RegionalCard
        region="Midwest"
        locationCount={8}
        status="optimal"
        laborCost="$38,900"
        budgetPercent={89}
        staffCount={267}
        alerts="2 equipment checks"
      />
      <RegionalCard
        region="West Coast"
        locationCount={10}
        status="optimal"
        laborCost="$45,500"
        budgetPercent={91}
        staffCount={318}
        alerts="1 maintenance scheduled"
      />
    </div>
  );
}
