/**
 * This file was generated from DigitalDateClock.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { CSSProperties } from "react";

export type DateFormatEnum = "YYYYMMDD" | "DDMMYYYY" | "MMDDYYYY" | "DDMMYYYYSLASH" | "MMDDYYYYSLASH" | "LONG" | "SHORTDAY";

export interface DigitalDateClockContainerProps {
    name: string;
    class: string;
    style?: CSSProperties;
    tabIndex?: number;
    updateIntervalMs: number;
    roundSeconds: boolean;
    showDate: boolean;
    dateFormat: DateFormatEnum;
}

export interface DigitalDateClockPreviewProps {
    /**
     * @deprecated Deprecated since version 9.18.0. Please use class property instead.
     */
    className: string;
    class: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    updateIntervalMs: number | null;
    roundSeconds: boolean;
    showDate: boolean;
    dateFormat: DateFormatEnum;
}
