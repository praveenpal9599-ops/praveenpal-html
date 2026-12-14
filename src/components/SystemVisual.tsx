import type { Project } from '../data/site';
import { publicAsset } from '../lib/runtime';

const visualImages: Record<Project['motif'], string> = {
    orbit: '/images/software_development.jpg',
    layers: '/images/ai_machine_learning.jpg',
    nodes: '/images/mobile_app_development.jpg',
    grid: '/images/performance_marketing.jpg',
    wave: '/images/product_design.jpg',
    web: '/images/ai_image.jpg',
    about: '/images/about_bg.jpg',
    softwaredev: '/images/software_developmentinner.jpg',
    clouddevelopment: '/images/cloud_development.jpg',
    mobileappdevelopment: '/images/mobileapp_development.jpg',
    productdesign: '/images/product_designinner.jpg',
    devops: '/images/devops.jpg',
    dataanalytics: '/images/data_analytics.jpg',
    softwaremodernization: '/images/performance_marketinginner.jpg',
};

export function SystemVisual({
    motif = 'orbit',
    className = '',
    label = 'Original abstract system illustration',
    image: imageOverride,
}: {
    motif?: Project['motif'];
    color?: string;
    className?: string;
    label?: string;
    /** Use a specific image instead of the motif's default (e.g. a real project cover). */
    image?: string;
}) {
    const image = imageOverride ?? visualImages[motif];

    return (
        <div className={`system-visual visual-${motif}${imageOverride ? ' has-image' : ''} ${className}`}>
            <img
                src={publicAsset(image)}
                alt={label}
                className="system-visual-image"
            />
        </div>
    );
}
