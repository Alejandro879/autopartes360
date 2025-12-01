import React from 'react';
import { Helmet } from 'react-helmet-async';

const SEO = ({
    title = 'Autopartes360 Chile | Repuestos CHERY, MG, FOTON, MAXUS, CHANGAN, CHEVROLET',
    description = 'Tienda online de repuestos automotrices en Chile. Venta de autopartes para CHERY, MG, FOTON, MAXUS, CHANGAN y CHEVROLET. Envíos gratis sobre $100.000.',
    keywords = 'autopartes chile, repuestos chery, repuestos mg, repuestos foton, repuestos maxus, repuestos changan, repuestos chevrolet',
    image = 'https://autopartes360.cl/og-image.jpg',
    url = 'https://autopartes360.cl/',
    type = 'website',
    schemaType = 'WebPage'
}) => {
    const structuredData = {
        '@context': 'https://schema.org',
        '@type': schemaType,
        name: title,
        description: description,
        url: url,
        image: image,
        publisher: {
            '@type': 'Organization',
            name: 'Autopartes360',
            logo: {
                '@type': 'ImageObject',
                url: 'https://autopartes360.cl/logo.png'
            }
        }
    };

    return (
        <Helmet>
            {/* Título y descripción */}
            <title>{title}</title>
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />

            {/* Canonical */}
            <link rel="canonical" href={url} />

            {/* Open Graph */}
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            <meta property="og:url" content={url} />
            <meta property="og:type" content={type} />

            {/* Twitter */}
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
            <meta name="twitter:card" content="summary_large_image" />

            {/* Schema.org */}
            <script type="application/ld+json">
                {JSON.stringify(structuredData)}
            </script>
        </Helmet>
    );
};

export default SEO;
