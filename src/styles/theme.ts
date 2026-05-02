export const theme = {
    colors: {
        primary_green: '#89A51E',
        light_green: '#D1E0A1',
        dark_green: '#5A6C13',
        grey_light: '#F5F5F5',
        grey_medium: '#E0E0E0',
        grey_dark: '#707070',
        black: '#333333',
        white: '#FFFFFF',
        // shadow: 0 4px 6px rgba(0, 0, 0, 0.1),
        primary: '#007AFF',
        secondary: '#666666',
        background: '#F5F5F5',
        border: '#EEEEEE',
        error: '#FF3B30',
        text: {
            primary: '#333333',
            secondary: '#666666',
        }
    },
    typography: {
        fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif',
        fontSize: {
            xs: '12px',
            sm: '14px',
            md: '16px',
            lg: '20px',
        },
        fontWeight: {
            regular: 400,
            medium: 500,
            bold: 700,
        }
    },
    spacing: {
        xs: '4px',
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
    },
    borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        circle: '50%',
    },
    transition: {
        base: '0.3s ease',
    },
    media: {
        tablet: '@media (max-width: 768px)',
    }
};

export type Theme = typeof theme;