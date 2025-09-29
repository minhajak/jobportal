import { useState } from "react";
import { Badge } from "../../../components";
import { cn } from "../../../lib/utils";
import useNetworkUpdate from "../hooks/useNetworkUpdate";

const networkUpdateList = [
  "achievement",
  "job_change",
  "work_anniversary",
  "birthday",
  "new_position",
];

const NetworkUpdate = () => {
  const {} = useNetworkUpdate();
  const [selected, setSelected] = useState<string>("all");

  const baseClasses =
    "text-[14px] px-2 rounded-[15px] py-1 outline-[1px] cursor-pointer capitalize transition-all duration-75 ease-in";

  const hoverClasses =
    "bg-white outline-gray-400 hover:outline-[1.5px] hover:outline-gray-700 hover:bg-slate-100";

  const activeClasses = "bg-green-900 text-white outline-none";

  return (
    <div>
      <div className="flex gap-2 flex-wrap pt-2 px-2 border-b pb-4">
        {/* "All" option */}
        <Badge
          key="all"
          onClick={() => setSelected("all")}
          className={cn(
            baseClasses,
            selected === "all" ? activeClasses : hoverClasses
          )}
          variant="secondary"
        >
          All
        </Badge>

        {networkUpdateList.map((updateType) => (
          <Badge
            key={updateType}
            onClick={() => setSelected(updateType)}
            className={cn(
              baseClasses,
              selected === updateType ? activeClasses : hoverClasses
            )}
            variant="secondary"
          >
            {updateType.replace("_", " ")}
          </Badge>
        ))}
      </div>

      <div className="p-4">
        <p className="text-sm text-gray-600">
          Showing updates for: <span className="font-semibold">{selected}</span>
        </p>
      </div>
    </div>
  );
};

export default NetworkUpdate;
