import { useOnClickOutside } from "@/hooks/use-on-click-outside";
import ArrowDownIcon from "@/icons/arrow-down-icon";
import { useState, useRef } from "react";

interface Props {
  setDropValue: (value: string) => void;
  dropData?: string[];
  initialValue: string;
  maxWidth: number;
}

export default function StringSelectDropdown({
  setDropValue,
  dropData = [],
  initialValue,
  maxWidth,
}: Props) {
  const [current, setCurrent] = useState(initialValue);
  const [showDrop, setShowDrop] = useState(false);

  const dropRef = useRef<HTMLDivElement | null>(null);

  useOnClickOutside(dropRef, () => setShowDrop(false));

  const handleSelect = (el: string) => {
    setShowDrop(false);
    setCurrent(el);
    setDropValue(el);
  };

  return (
    <div
      ref={dropRef}
      className="w-full flex flex-col relative items-center"
      style={{
        maxWidth: `${maxWidth}px`,
      }}
    >
      <button
        type="button"
        onClick={() => setShowDrop((prev) => !prev)}
        className={`input-border w-full flex items-center justify-between rounded-md px-2.5 py-2 border border-gray-400 cursor-pointer`}
      >
        <p className={`font-medium text-sm capitalize text-gray-700`}>
          {current}
        </p>

        <div
          className="text-gray-700 h-fit"
          style={{
            transform: `rotateZ(${showDrop ? "180" : "0"}deg)`,
            transition: "transform ease 200ms",
          }}
        >
          <ArrowDownIcon />
        </div>
      </button>

      {showDrop && dropData.length > 0 && (
        <div className="w-full max-h-[200px] overflow-y-scroll py-[10px] absolute top-[40px] flex flex-col gap-[5px] bg-white z-30 rounded-[5px] border border-gray-400">
          {dropData.map((data, index) => (
            <button
              key={index}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                handleSelect(data);
              }}
              className="py-[5px] px-[15px] text-left hover:bg-gray-200 cursor-pointer"
            >
              <p className="font-normal text-sm text-gray-700 capitalize">
                {data}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
