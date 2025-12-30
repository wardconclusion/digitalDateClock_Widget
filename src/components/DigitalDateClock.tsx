import { ReactElement, createElement, useEffect, useState } from "react";

// Importeer de automatisch gegenereerde properties
import { DigitalDateClockContainerProps } from "../../typings/DigitalDateClockProps";

/**
 * Helper functie om een getal met een voorloopnul op te maken (bijv. 9 -> 09).
 */
function formatNumber(num: number): string {
    return num.toString().padStart(2, "0");
}

/**
 * De hoofdcomponent van de digitale klok widget.
 * * We casten de props (DigitalDateClockContainerProps) naar een meer specifieke type
 * om er zeker van te zijn dat de essentiële properties aanwezig zijn.
 */
export function DigitalDateClockComponent(props: DigitalDateClockContainerProps): ReactElement {
    // We gebruiken destructuring en een type assertion om de essentiele props te garanderen
    // Dit is nodig omdat de gegenereerde typings soms alle custom props optioneel maken.
    const {
        updateIntervalMs,
        roundSeconds,
        showDate = false,
        class: className,
        style
    } = props as {
        updateIntervalMs: number;
        roundSeconds: boolean;
        showDate?: boolean;
        class?: string;
        style?: string;
    };

    /**
     * Helper functie om de datum te formatteren in YYYY-MM-DD formaat.
     */
    function formatDate(date: Date): string {
        const jaar = date.getFullYear();
        const maand = formatNumber(date.getMonth() + 1);
        const dag = formatNumber(date.getDate());
        return `${jaar}-${maand}-${dag}`;
    }

    /**
     * FUNCTIE: Berekent de geformatteerde tijd, inclusief afrondingslogica.
     */
    const getFormattedTime = () => {
        const now = new Date();
        const uren = formatNumber(now.getHours());
        const minuten = formatNumber(now.getMinutes());
        let finalSeconds: string;

        const currentSeconds = now.getSeconds();

        // Let op: We gebruiken hier updateIntervalMs en roundSeconds direct,
        // nu ze gedestructureerd zijn.
        if (roundSeconds) {
            // Bepaal het veelvoud (bijv. 5000ms / 1000 = 5 seconden)
            const roundingMultiple = Math.max(1, Math.round(updateIntervalMs / 1000));

            // Rond de seconden naar beneden af naar het dichtstbijzijnde veelvoud
            const roundedSeconds = Math.floor(currentSeconds / roundingMultiple) * roundingMultiple;

            finalSeconds = formatNumber(roundedSeconds);
        } else {
            // Toon de exacte seconden
            finalSeconds = formatNumber(currentSeconds);
        }

        const tijd = `${uren}:${minuten}:${finalSeconds}`;
        
        // Voeg de datum toe als showDate is ingeschakeld
        if (showDate) {
            const datum = formatDate(now);
            return `${datum} ${tijd}`;
        }
        
        return tijd;
    };

    // 1. STATE: Houdt de geformatteerde tijd bij
    const [tijd, setTijd] = useState(getFormattedTime());

    // 2. EFFECT: Beheert de periodieke update
    useEffect(() => {
        // Start het interval met de geconfigureerde frequentie
        const intervalId = setInterval(() => {
            setTijd(getFormattedTime()); // Update met de nieuwe logica
        }, updateIntervalMs); // Gebruik gedestructureerde prop

        // Opruiming: Stop het interval bij unmount of bij wijziging van props
        return () => {
            clearInterval(intervalId);
        };

        // De effect moet opnieuw draaien als het interval of de afrondingsinstelling verandert
    }, [updateIntervalMs, roundSeconds, showDate]); // Gebruik gedestructureerde props als dependencies

    // 3. RENDER: Toon de huidige tijd
    return createElement(
        "div",
        {
            // Voeg de custom klasse toe aan de Mendix klasse
            className: `klok-widget-container ${className ?? ""}`,
            // Pas de Mendix inline styling toe
            style,
            name: props.name
        },
        tijd
    );
}

// OUDE, ONGEBRUIKTE FUNCTIE VERWIJDERD:
// function formatTijd(date: Date): string { ... }


