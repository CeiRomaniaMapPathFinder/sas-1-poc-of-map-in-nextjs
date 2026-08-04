"use client";

import { useState } from "react";
import styles from "./RomaniaMap.module.css";

type Point = {
    x: number;
    y: number;
};

const CITIES = {

    Arad: { x: 100, y: 210 },
    Zerind: { x: 150, y: 135 },
    Oradea: { x: 215, y: 75 },
    Sibiu: { x: 320, y: 255 },
    Timisoara: { x: 105, y: 350 },
    Lugoj: { x: 195, y: 405 },
    Mehadia: { x: 220, y: 485 },
    Drobeta: { x: 225, y: 570 },
    Craiova: { x: 405, y: 585 },
    "Rimnicu Vilcea": { x: 380, y: 335 },
    Fagaras: { x: 515, y: 255 },
    Pitesti: { x: 565, y: 415 },
    Bucharest: { x: 730, y: 480 },
    Giurgiu: { x: 700, y: 590 },
    Urziceni: { x: 820, y: 420 },
    Hirsova: { x: 930, y: 420 },
    Eforie: { x: 975, y: 505 },
    Vaslui: { x: 875, y: 270 },
    Iasi: { x: 830, y: 165 },
    Neamt: { x: 720, y: 95 },
} satisfies Record<string, Point>;

type CityName = keyof typeof CITIES;

type Road = {
    from: CityName;
    to: CityName;
    cost: number;
    labelX?: number;
    labelY?: number;
};

const ROADS: Road[] = [
    {
        from: "Arad",
        to: "Zerind",
        cost: 75,
        labelX: 100,
        labelY: 165,
    },
    {
        from: "Zerind",
        to: "Oradea",
        cost: 71,
        labelX: 170,
        labelY: 90,
    },
    {
        from: "Oradea",
        to: "Sibiu",
        cost: 151,
        labelX: 300,
        labelY: 165,
    },
    {
        from: "Arad",
        to: "Sibiu",
        cost: 140,
        labelX: 205,
        labelY: 215,
    },
    {
        from: "Arad",
        to: "Timisoara",
        cost: 118,
        labelX: 75,
        labelY: 295,
    },
    {
        from: "Timisoara",
        to: "Lugoj",
        cost: 111,
        labelX: 135,
        labelY: 400,
    },
    {
        from: "Lugoj",
        to: "Mehadia",
        cost: 70,
        labelX: 185,
        labelY: 455,
    },
    {
        from: "Mehadia",
        to: "Drobeta",
        cost: 75,
        labelX: 195,
        labelY: 535,
    },
    {
        from: "Drobeta",
        to: "Craiova",
        cost: 120,
        labelX: 315,
        labelY: 560,
    },
    {
        from: "Craiova",
        to: "Rimnicu Vilcea",
        cost: 146,
        labelX: 365,
        labelY: 470,
    },
    {
        from: "Craiova",
        to: "Pitesti",
        cost: 138,
        labelX: 505,
        labelY: 515,
    },
    {
        from: "Sibiu",
        to: "Rimnicu Vilcea",
        cost: 80,
        labelX: 370,
        labelY: 290,
    },
    {
        from: "Sibiu",
        to: "Fagaras",
        cost: 99,
        labelX: 420,
        labelY: 240,
    },
    {
        from: "Rimnicu Vilcea",
        to: "Pitesti",
        cost: 97,
        labelX: 480,
        labelY: 360,
    },
    {
        from: "Fagaras",
        to: "Bucharest",
        cost: 211,
        labelX: 630,
        labelY: 335,
    },
    {
        from: "Pitesti",
        to: "Bucharest",
        cost: 101,
        labelX: 640,
        labelY: 425,
    },
    {
        from: "Bucharest",
        to: "Giurgiu",
        cost: 90,
        labelX: 690,
        labelY: 535,
    },
    {
        from: "Bucharest",
        to: "Urziceni",
        cost: 85,
        labelX: 785,
        labelY: 470,
    },
    {
        from: "Urziceni",
        to: "Hirsova",
        cost: 98,
        labelX: 875,
        labelY: 405,
    },
    {
        from: "Hirsova",
        to: "Eforie",
        cost: 86,
        labelX: 975,
        labelY: 455,
    },
    {
        from: "Urziceni",
        to: "Vaslui",
        cost: 142,
        labelX: 870,
        labelY: 355,
    },
    {
        from: "Vaslui",
        to: "Iasi",
        cost: 92,
        labelX: 875,
        labelY: 215,
    },
    {
        from: "Iasi",
        to: "Neamt",
        cost: 87,
        labelX: 785,
        labelY: 115,
    },
];

const CITY_NAMES = Object.keys(CITIES) as CityName[];

type SelectionMode = "start" | "goal";

export default function RomaniaMap() {
    const [startCity, setStartCity] = useState<CityName | null>(null);
    const [goalCity, setGoalCity] = useState<CityName | null>(null);
    const [path, setPath] = useState<CityName[]>([]);

    const [selectionMode, setSelectionMode] =
        useState<SelectionMode>("start");

    function handleCityClick(city: CityName) {
        if (selectionMode === "start") {
            setStartCity(city);
            setSelectionMode("goal");
        } else {
            setGoalCity(city);
            setSelectionMode("start");
        }
    }

    function getCityColor(city: CityName): string {
        if (city === startCity && city === goalCity) {
            return "#9333ea";
        }

        if (city === startCity) {
            return "#16a34a";
        }

        if (city === goalCity) {
            return "#dc2626";
        }

        return "#ffffff";
    }

    function getCityStroke(city: CityName): string {
        if (city === startCity) {
            return "#166534";
        }

        if (city === goalCity) {
            return "#991b1b";
        }

        return "#172033";
    }

    function resetSelection() {
        setStartCity(null);
        setGoalCity(null);
        setPath([]);
        setSelectionMode("start");
    }
    return (

        <section>
            <div className={styles.controls}>
                <label className={styles.field}>
                    <span>Start city</span>

                    <select
                        className={styles.select}
                        value={startCity ?? ""}
                        onChange={(event) => {
                            const value = event.target.value;
                            setStartCity(
                                value === "" ? null : (value as CityName)
                            );
                        }}

                    >
                        <option value="">Choose start city</option>
                        {CITY_NAMES.map((city) => (
                            <option key={city} value={city}>
                                {city}
                            </option>
                        ))}
                    </select>
                </label>

                <button
                    type="button"
                    className={`${styles.button} ${styles.modeButton} ${
                        selectionMode === "start" ? styles.activeStart : ""
                    }`}
                    onClick={() => setSelectionMode("start")}
                >
                    Select start on map
                </button>

                <label className={styles.field}>
                    <span>Goal city</span>

                    <select
                        className={styles.select}
                        value={goalCity ?? ""}
                        onChange={(event) => {
                            const value = event.target.value;
                            setGoalCity(
                                value === "" ? null : (value as CityName)
                            );
                        }}
                    >
                        <option value="">Choose goal city</option>
                        {CITY_NAMES.map((city) => (
                            <option key={city} value={city}>
                                {city}
                            </option>
                        ))}
                    </select>
                </label>

                <button
                    type="button"
                    className={`${styles.button} ${styles.modeButton} ${
                        selectionMode === "goal" ? styles.activeGoal : ""
                    }`}
                    onClick={() => setSelectionMode("goal")}
                >
                    Select goal on map
                </button>

                <button
                    type="button"
                    className={`${styles.button} ${styles.resetButton}`}
                    onClick={resetSelection}
                >
                    Reset
                </button>
            </div>

            <div className={styles.summary}>
                <div className={styles.summaryItem}>
                    <span className={`${styles.dot} ${styles.startDot}`} />
                    Start: <strong>{startCity}</strong>
                </div>

                <div className={styles.summaryItem}>
                    <span className={`${styles.dot} ${styles.goalDot}`} />
                    Goal: <strong>{goalCity}</strong>
                </div>

                <div className={styles.summaryItem}>
                    Next click selects:{" "}
                    <strong>
                        {selectionMode === "start" ? "Start" : "Goal"}
                    </strong>
                </div>
            </div>

            {startCity !== null &&
                goalCity !== null &&
                startCity === goalCity && (
                    <div className={styles.warning}>
                        Start and goal are currently the same city. Select a
                        different goal before running a search.
                    </div>

                )}
            {startCity === null && goalCity === null && (
                <div className={styles.warning}>
                    No start or goal city selected. Select a start and goal city before running a search.
                </div>

            )}

            <div className={styles.graphWrapper}>
                <svg
                    viewBox="0 0 1050 680"
                    role="img"
                    aria-label="Romania pathfinding graph with cities, road connections, and road costs"
                    className={styles.graph}
                >
                    <rect
                        x="0"
                        y="0"
                        width="1050"
                        height="680"
                        rx="24"
                        className={styles.graphBackground}
                    />

                    <g aria-label="Road connections">
                        {ROADS.map((road) => {
                            const start = CITIES[road.from];
                            const end = CITIES[road.to];

                            return (
                                <line
                                    key={`${road.from}-${road.to}`}
                                    x1={start.x}
                                    y1={start.y}
                                    x2={end.x}
                                    y2={end.y}
                                    className={styles.roadLine}
                                />
                            );
                        })}
                    </g>

                    {startCity && goalCity && startCity !== goalCity && (
                        <g aria-label="Selected path">
                            <line
                                x1={CITIES[startCity].x}
                                y1={CITIES[startCity].y}
                                x2={CITIES[goalCity].x}
                                y2={CITIES[goalCity].y}
                                className={styles.pathLine}
                            />
                        </g>
                    )}

                    <g aria-label="Road costs">
                        {ROADS.map((road) => {
                            const start = CITIES[road.from];
                            const end = CITIES[road.to];

                            const labelX =
                                road.labelX ?? (start.x + end.x) / 2;

                            const labelY =
                                road.labelY ?? (start.y + end.y) / 2;

                            return (
                                <text
                                    key={`cost-${road.from}-${road.to}`}
                                    x={labelX}
                                    y={labelY}
                                    textAnchor="middle"
                                    dominantBaseline="middle"
                                    className={styles.roadCost}
                                >
                                    {road.cost}
                                </text>
                            );
                        })}
                    </g>

                    <g aria-label="Cities">
                        {CITY_NAMES.map((city) => {
                            const position = CITIES[city];

                            return (
                                <g
                                    key={city}
                                    role="button"
                                    aria-label={`Select ${city}`}
                                    className={styles.cityNode}
                                    onClick={() => handleCityClick(city)}
                                >
                                    <circle
                                        cx={position.x}
                                        cy={position.y}
                                        r="13"
                                        fill={getCityColor(city)}
                                        stroke={getCityStroke(city)}
                                        strokeWidth="4"
                                    />

                                    <circle
                                        cx={position.x}
                                        cy={position.y}
                                        r="23"
                                        fill="transparent"
                                    />

                                    <text
                                        x={position.x}
                                        y={position.y + 31}
                                        textAnchor="middle"
                                        className={styles.cityLabel}
                                    >
                                        {city}
                                    </text>
                                </g>
                            );
                        })}
                    </g>

                    <g transform="translate(30 650)">
                        <circle
                            cx="0"
                            cy="0"
                            r="8"
                            fill="#16a34a"
                        />
                        <text x="15" y="5" className={styles.legendText}>
                            Start
                        </text>

                        <circle
                            cx="100"
                            cy="0"
                            r="8"
                            fill="#dc2626"
                        />
                        <text x="115" y="5" className={styles.legendText}>
                            Goal
                        </text>

                        <circle
                            cx="195"
                            cy="0"
                            r="8"
                            fill="#ffffff"
                            stroke="#172033"
                            strokeWidth="3"
                        />
                        <text x="210" y="5" className={styles.legendText}>
                            Unselected city
                        </text>
                    </g>
                </svg>
            </div>
        </section>
    );
}