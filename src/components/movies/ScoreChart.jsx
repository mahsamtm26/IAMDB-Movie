// src/components/movies/ScoreChart.jsx
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';



const ScoreChart = ({ voteAverage }) => {
    // percentage score calculation
    const scorePercentage = Math.round(voteAverage * 10);
    
    // remaining percentage
    const remaining = 100 - scorePercentage;

    // Data structure for Recharts
    const data = [
        { name: 'Score', value: scorePercentage },
        { name: 'Remaining', value: remaining },
    ];
    
    // Inline style for the center percentage text
    const centerTextStyle = {
        color:"#724CF9",
        top: '50%', 
        left: '50%', 
        transform: 'translate(-50%, -50%)',
        position: 'absolute'
    };

    return (
       
        <div className="w-24 h-24 relative"> 
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="value"
                        innerRadius={34} // inner radius
                        outerRadius={40} // outer radius
                        startAngle={90}
                        endAngle={450}
                        cornerRadius={1} 
                        stroke="none"
                    >
                        {/* score */}
                        <Cell key={`cell-score`} fill={"#724CF9"} />
                        {/* remaining: gray */}
                        <Cell key={`cell-remaining`} fill={"#4b5563"} opacity={0.3} /> 
                    </Pie>
                </PieChart>
            </ResponsiveContainer>

            {/* Display percentage text overlay */}
            <div 
                className="flex items-center justify-center text-xl font-extrabold"
                style={centerTextStyle} 
            >
                {voteAverage}
            </div>
        </div>
    );
};

export default ScoreChart;