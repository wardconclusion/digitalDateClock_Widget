import { ReactElement, createElement } from "react";

import { DigitalDateClockComponent } from "./components/DigitalDateClock";

export function preview(): ReactElement {
    return <DigitalDateClockComponent name={""} class={""} updateIntervalMs={0} roundSeconds={false} showDate={false} dateFormat={"YYYYMMDD"} />;
}
export function getPreviewCss(): string {
    return require("./ui/DigitalDateClock.css");
}


