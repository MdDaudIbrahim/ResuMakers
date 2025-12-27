import { cn } from '../lib/utils';

export function LogoMarquee() {
    const logos = [
        { name: 'Google', color: 'text-gray-400' },
        { name: 'Microsoft', color: 'text-gray-400' },
        { name: 'Spotify', color: 'text-gray-400' },
        { name: 'Amazon', color: 'text-gray-400' },
        { name: 'Airbnb', color: 'text-gray-400' },
        { name: 'Netflix', color: 'text-gray-400' },
        { name: 'Meta', color: 'text-gray-400' },
        { name: 'Adobe', color: 'text-gray-400' },
    ];

    return (
        <div className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
            <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-scroll">
                {logos.map((logo, index) => (
                    <li key={index} className="text-2xl md:text-3xl font-serif font-bold text-gray-300">
                        {logo.name}
                    </li>
                ))}
            </ul>
            <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 [&_img]:max-w-none animate-scroll" aria-hidden="true">
                {logos.map((logo, index) => (
                    <li key={index} className="text-2xl md:text-3xl font-serif font-bold text-gray-300">
                        {logo.name}
                    </li>
                ))}
            </ul>
        </div>
    );
}
