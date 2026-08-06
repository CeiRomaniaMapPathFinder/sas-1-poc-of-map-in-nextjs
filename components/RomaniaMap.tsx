"use client";

import { useState } from "react";
import styles from "./RomaniaMap.module.css";

type Point = {
    x: number;
    y: number;
};

const CITIES = {

    Arad: { x: 105, y: 195 },
    Zerind: { x: 130, y: 125 },
    Oradea: { x: 170, y: 50 },
    Sibiu: { x: 305, y: 255 },
    Timisoara: { x: 105, y: 345 },
    Lugoj: { x: 235, y: 405 },
    Mehadia: { x: 235, y: 475 },
    Drobeta: { x: 235, y: 550 },
    Craiova: { x: 385, y: 570 },
    "Rimnicu Vilcea": { x: 355, y: 345 },
    Fagaras: { x: 480, y: 275 },
    Pitesti: { x: 510, y: 425 },
    Bucharest: { x: 650, y: 495 },
    Giurgiu: { x: 605, y: 600 },
    Urziceni: { x: 745, y: 460 },
    Hirsova: { x: 880, y: 460 },
    Eforie: { x: 930, y: 560 },
    Vaslui: { x: 840, y: 280 },
    Iasi: { x: 775, y: 170 },
    Neamt: { x: 660, y: 115 },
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
        labelX: 90,
        labelY: 155,
    },
    {
        from: "Zerind",
        to: "Oradea",
        cost: 71,
        labelX: 120,
        labelY: 80,
    },
    {
        from: "Oradea",
        to: "Sibiu",
        cost: 151,
        labelX: 260,
        labelY: 145,
    },
    {
        from: "Arad",
        to: "Sibiu",
        cost: 140,
        labelX: 205,
        labelY: 210,
    },
    {
        from: "Arad",
        to: "Timisoara",
        cost: 118,
        labelX: 80,
        labelY: 280,
    },
    {
        from: "Timisoara",
        to: "Lugoj",
        cost: 111,
        labelX: 160,
        labelY: 395,
    },
    {
        from: "Lugoj",
        to: "Mehadia",
        cost: 70,
        labelX: 210,
        labelY: 450,
    },
    {
        from: "Mehadia",
        to: "Drobeta",
        cost: 75,
        labelX: 210,
        labelY: 525,
    },
    {
        from: "Drobeta",
        to: "Craiova",
        cost: 120,
        labelX: 310,
        labelY: 545,
    },
    {
        from: "Craiova",
        to: "Rimnicu Vilcea",
        cost: 146,
        labelX: 395,
        labelY: 470,
    },
    {
        from: "Craiova",
        to: "Pitesti",
        cost: 138,
        labelX: 465,
        labelY: 515,
    },
    {
        from: "Sibiu",
        to: "Rimnicu Vilcea",
        cost: 80,
        labelX: 350,
        labelY: 300,
    },
    {
        from: "Sibiu",
        to: "Fagaras",
        cost: 99,
        labelX: 405,
        labelY: 250,
    },
    {
        from: "Rimnicu Vilcea",
        to: "Pitesti",
        cost: 97,
        labelX: 420,
        labelY: 410,
    },
    {
        from: "Fagaras",
        to: "Bucharest",
        cost: 211,
        labelX: 595,
        labelY: 385,
    },
    {
        from: "Pitesti",
        to: "Bucharest",
        cost: 101,
        labelX: 560,
        labelY: 475,
    },
    {
        from: "Bucharest",
        to: "Giurgiu",
        cost: 90,
        labelX: 640,
        labelY: 565,
    },
    {
        from: "Bucharest",
        to: "Urziceni",
        cost: 85,
        labelX: 690,
        labelY: 460,
    },
    {
        from: "Urziceni",
        to: "Hirsova",
        cost: 98,
        labelX: 820,
        labelY: 445,
    },
    {
        from: "Hirsova",
        to: "Eforie",
        cost: 86,
        labelX: 925,
        labelY: 510,
    },
    {
        from: "Urziceni",
        to: "Vaslui",
        cost: 142,
        labelX: 820,
        labelY: 375,
    },
    {
        from: "Vaslui",
        to: "Iasi",
        cost: 92,
        labelX: 830,
        labelY: 225,
    },
    {
        from: "Iasi",
        to: "Neamt",
        cost: 87,
        labelX: 730,
        labelY: 130,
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
                    className={`${styles.button} ${styles.modeButton} ${selectionMode === "start" ? styles.activeStart : ""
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
                    className={`${styles.button} ${styles.modeButton} ${selectionMode === "goal" ? styles.activeGoal : ""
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
                    {/* <image
                        href="/romania-prototype.png"
                        x="20"
                        y="20"
                        width="980"
                        height="620"
                        preserveAspectRatio="none"
                        opacity="0.22"
                        pointerEvents="none"
                        aria-hidden="true"
                        transform="translate(490 310) scale(1) translate(-490 -310)"
                    /> */}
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