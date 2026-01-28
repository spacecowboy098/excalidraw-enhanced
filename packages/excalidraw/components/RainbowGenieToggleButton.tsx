import clsx from "clsx";

import "./ToolIcon.scss";

import { SparklesIcon } from "./icons";

import type { ToolButtonSize } from "./ToolButton";

type RainbowGenieToggleProps = {
  title?: string;
  name?: string;
  checked: boolean;
  onChange?(): void;
  isMobile?: boolean;
};

const DEFAULT_SIZE: ToolButtonSize = "medium";

export const RainbowGenieToggleButton = (props: RainbowGenieToggleProps) => {
  return (
    <label
      className={clsx(
        "ToolIcon ToolIcon__rainbow-genie",
        `ToolIcon_size_${DEFAULT_SIZE}`,
        {
          "is-mobile": props.isMobile,
        },
      )}
      title={props.title}
    >
      <input
        className="ToolIcon_type_checkbox"
        type="checkbox"
        name={props.name}
        onChange={props.onChange}
        checked={props.checked}
        aria-label={props.title}
        data-testid="toolbar-rainbow-genie"
      />
      <div className="ToolIcon__icon">{SparklesIcon}</div>
    </label>
  );
};
