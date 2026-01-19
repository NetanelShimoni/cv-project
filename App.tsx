import React, { useEffect, useState, useMemo } from "react";
const ELLIPSIS = "\u2026"; // Please use this in your solution and NOT '...' (three dots)

interface ChipListProps {
  chips?: { label: string }[];
  maxChips?: number;
  maxTextLength?: number;
}

interface ChipProps {
  label: string;
}

export const ChipList = ({ chips, maxChips, maxTextLength }: ChipListProps) => {
  const [chipsToDisplay, setChipsToDisplay] = useState<{ label: string }[]>([]);
  const getMoreItemNumber = useMemo((): number => {
    if (maxChips && chips) {
      return maxChips ? chips.length - maxChips : 0;
    }
    return 0;
  }, [maxChips, chips]);

  useEffect(() => {
    if (chips?.length) {
      setChipsToDisplay(chips.slice(0, maxChips));
    }
  }, [maxChips, chips]);

  const getLabel = (label: string): string => {
    if (!maxTextLength || label.length < maxTextLength) {
      return label;
    } else {
      const newLabel = label.slice(0, maxTextLength);
      return newLabel + ELLIPSIS;
    }
  };

  if (!chips || (maxChips && maxChips <= 0)) return <React.Fragment />;
  return (
    <section style={{ display: "flex", gap: "8px", alignItems: "center" }}>
      {chipsToDisplay.map((chip, index) => (
        <div
          style={{
            border: "1px solid #bbbbbb",
            padding: "4px",
            borderRadius: "8px",
          }}
          data-testid={`chip-${index}`} // use index of each item here
          key={index}
        >
          {getLabel(chip.label)} {/* replace this once you load the chips */}
        </div>
      ))}

      {getMoreItemNumber > 0 && (
        <aside data-testid="exceeding-text">
          {getMoreItemNumber} more items
        </aside>
      )}
    </section>
  );
};

const sampleChips: ChipProps[] = [
  { label: "123456789" },
  { label: "123456" },
  { label: "1234567" },
  { label: "12345678" },
  { label: "12345" },
];

// used in the preview tab, don't remove this
//(you can add and change the parameters to test different cases)

export default function App() {
  return <ChipList maxChips={-3} maxTextLength={10} chips={sampleChips} />;
  // return <ChipList maxChips={4} chips={sampleChips} />;
  // return <ChipList maxChips={8} chips={sampleChips} />;
  // return <ChipList />;
  // return <ChipList maxTextLength={6} chips={sampleChips} />;
}
