import "./ui/DigitalDateClock.css";

import { ReactElement, createElement } from "react";

import { DigitalDateClockComponent } from "./components/DigitalDateClock";
import { DigitalDateClockContainerProps } from "typings/DigitalDateClockProps";

export function DigitalDateClock(props: DigitalDateClockContainerProps): ReactElement {
    return (
        <DigitalDateClockComponent
            updateIntervalMs={props.updateIntervalMs}
            name={props.name}
            class={props.class}
            style={props.style}
            roundSeconds={props.roundSeconds}
            showDate={props.showDate}
            dateFormat={props.dateFormat}
        />
    );
}


