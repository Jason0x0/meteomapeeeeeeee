import React, { useRef, useEffect } from 'react';

// Declare D3 and TopoJSON as they are loaded from CDN
declare const d3: any;
declare const topojson: any;

interface MapComponentProps {
    onLocationSelect: (locationName: string) => void;
}

const MapComponent: React.FC<MapComponentProps> = ({ onLocationSelect }) => {
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        const svg = d3.select(svgRef.current);
        if (!svg.node()) return; // Prevent errors on fast re-renders

        const { width, height } = svg.node().getBoundingClientRect();

        const projection = d3.geoMercator().scale(width / 2 / Math.PI).translate([width / 2, height / 1.5]);
        const path = d3.geoPath().projection(projection);
        
        svg.selectAll("*").remove(); // Clear SVG from previous renders to prevent duplication
        const g = svg.append("g");

        // Tooltip - create a specific D3 object for it
        const tooltip = d3.select("body").append("div")
            .attr("class", "absolute z-10 p-2 text-white bg-black bg-opacity-75 rounded-md text-sm pointer-events-none")
            .style("opacity", 0);

        d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
            .then((world: any) => {
                const countries = topojson.feature(world, world.objects.countries);

                g.selectAll("path")
                    .data(countries.features)
                    .enter().append("path")
                    .attr("d", path)
                    .attr("fill", "#4A5568") // gray-700
                    .attr("stroke", "#1A202C") // gray-900
                    .style("cursor", "pointer")
                    .style("transition", "fill 0.2s ease-in-out")
                    .on("mouseover", function (event: MouseEvent, d: any) {
                        d3.select(this).attr("fill", "#6366F1"); // indigo-500
                        tooltip.transition().duration(200).style("opacity", .9);
                        tooltip.html(d.properties.name)
                            .style("left", (event.pageX + 10) + "px")
                            .style("top", (event.pageY - 28) + "px");
                    })
                    .on("mouseout", function () {
                        d3.select(this).attr("fill", "#4A5568"); // gray-700
                        tooltip.transition().duration(500).style("opacity", 0);
                    })
                    .on("click", (event: MouseEvent, d: any) => {
                        onLocationSelect(d.properties.name);
                        tooltip.style("opacity", 0);
                    });
            });
        
        // Add zoom and pan
        const zoom = d3.zoom()
            .scaleExtent([1, 8])
            .on('zoom', (event: any) => {
                g.attr('transform', event.transform);
            });

        svg.call(zoom);

        // Cleanup function for when the component unmounts
        return () => {
            tooltip.remove();
        };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [onLocationSelect]);

    return (
        <div className="w-full h-screen relative bg-gray-900">
            {/* Title overlaid on top of the map */}
            <div className="absolute top-8 left-0 right-0 text-center z-10 pointer-events-none">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-2">MeteoMood</h1>
                <p className="text-lg md:text-xl text-gray-300">Click a country to generate an atmospheric mood.</p>
            </div>
             {/* Map container takes full screen */}
            <svg ref={svgRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
        </div>
    );
};

export default MapComponent;