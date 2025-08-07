import { useOnClickOutside } from "@/hooks/use-on-click-outside";
import ArrowDownIcon from "@/icons/arrow-down-icon";
import { useState, useRef } from "react";

interface Props {
  setDropValue: (value: string) => void;
  dropData?: string[];
  initialValue: string;
  error?: boolean;
  placeholder: string;
}

export default function StringSearchAndSelectDropdown({
  setDropValue,
  dropData = [],
  initialValue,
  error = false,
  placeholder,
}: Props) {
  const [current, setCurrent] = useState(initialValue);
  const [showDrop, setShowDrop] = useState(false);

  const dropRef = useRef<HTMLDivElement | null>(null);

  useOnClickOutside(dropRef, () => setShowDrop(false));

  const handleChange = (value: string) => {
    setCurrent(value);
    setShowDrop(true);
  };

  const handleSelect = (el: string) => {
    setShowDrop(false);
    setCurrent(el);
    setDropValue(el);
  };

  const filteredData = dropData.filter((data) =>
    String(data).toLowerCase().includes(String(current).toLowerCase())
  );

  return (
    <div ref={dropRef} className="w-full flex flex-col relative items-center">
      <div
        className={`w-full flex items-center justify-between rounded-md px-2.5 py-2 ${
          error ? "input-border-error" : "input-border"
        }`}
      >
        <input
          onChange={(e) => handleChange(e.target.value)}
          onFocus={() => setShowDrop(true)}
          type="text"
          value={current}
          placeholder={placeholder}
          className="flex-1 max-w-[80%] bg-transparent text-[#8A8AA3] font-normal text-sm focus:text-[#121217] focus:outline-none placeholder:text-[#8A8AA3]"
        />

        <div
          className="text-[#8A8AA3] h-fit"
          style={{
            transform: `rotateZ(${showDrop ? "180" : "0"}deg)`,
            transition: "transform ease 200ms",
          }}
        >
          <ArrowDownIcon />
        </div>
      </div>

      {showDrop && filteredData.length > 0 && (
        <div className="w-full max-h-[200px] overflow-y-scroll py-[10px] absolute top-[40px] flex flex-col gap-[5px] bg-white z-30 rounded-[5px] border border-[#E7EFEA]">
          {filteredData.map((data, index) => (
            <button
              key={index}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                handleSelect(data);
              }}
              className="py-[5px] px-[15px] text-left hover:bg-[#F9F9F9]"
            >
              <p className="font-normal text-sm text-[#858585] capitalize">
                {data}
              </p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
