"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
} from "recharts";

const data = [
    { month: "Jan", prev: 0, reel: 0 },
    { month: "Fev", prev: 5, reel: 2 },
    { month: "Mar", prev: 15, reel: 12 },
    { month: "Avr", prev: 25, reel: 28 },
    { month: "Mai", prev: 35, reel: 38 },
    { month: "Juin", prev: 45, reel: 45 },
    { month: "Juil", prev: 55, reel: null },
    { month: "Aout", prev: 65, reel: null },
    { month: "Sep", prev: 75, reel: null },
    { month: "Oct", prev: 85, reel: null },
    { month: "Nov", prev: 95, reel: null },
    { month: "Dec", prev: 100, reel: null },
];

export function EngagementChart() {
    return (
        <Card className="col-span-4 lg:col-span-2">
            <CardHeader>
                <CardTitle>Courbe d'Engagement (S-Curve)</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                        data={data}
                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                    >
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                        <XAxis
                            dataKey="month"
                            stroke="#888888"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis
                            stroke="#888888"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `${value}%`}
                        />
                        <Tooltip
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Legend />
                        <Line
                            type="monotone"
                            dataKey="prev"
                            name="Prévisionnel"
                            stroke="#94a3b8"
                            strokeWidth={2}
                            dot={false}
                            strokeDasharray="5 5"
                        />
                        <Line
                            type="monotone"
                            dataKey="reel"
                            name="Réel"
                            stroke="#3b82f6"
                            strokeWidth={2}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
    );
}
