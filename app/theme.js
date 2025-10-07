'use client';

import { CssBaseline } from '@mui/material';
import { createTheme, darken, lighten, ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import PropTypes from 'prop-types';
import { useMemo } from 'react';
import { common, grey, palette, primary } from './palette';

// ----------------------------------------------------------------------------------------------------------

export default function ThemeProvider({ children }) {
    const memoizedValue = useMemo(
        () => ({
            palette: {
                ...palette(),
            },
            typography: {
                fontFamily: "'Inter', sans-serif",
                body2: {
                    fontWeight: 400,
                    fontSize: 'calc(12px + (14 - 12) * ((100vw - 300px) / (1600 - 300)))',
                    color: grey[400],
                },
                body3: {
                    fontWeight: 400,
                    fontSize: 'calc(12px + (14 - 12) * ((100vw - 300px) / (1600 - 300)))',
                    color: grey[600],
                },
                error: {
                    color: common.error,
                },
            },
            breakpoints: {
                values: {
                    xs: 0,
                    sm: 600,
                    md: 960,
                    lg: 1280,
                    mlg: 1400,
                    xl: 1620,
                    xxl: 1800,
                },
            },
            components: {
                MuiOutlinedInput: {
                    styleOverrides: {
                        root: ({ theme }) => ({
                            borderRadius: '4px',
                            '& fieldset': {
                                borderColor: grey[500],
                            },
                            '&:hover fieldset': {
                                borderColor: theme.palette.primary.main,
                            },
                            '&.Mui-focused fieldset': {
                                borderColor: theme.palette.primary.main,
                                borderWidth: '1px',
                            },
                        }),
                    },
                },
                MuiCard: {
                    styleOverrides: {
                        root: ({ theme }) => ({
                            border: 'none',
                            borderRadius: '8px',
                            boxShadow: '0px 6px 12px #00101F33',
                            backgroundColor: theme.palette.primary.card,
                        }),
                    },
                },
                MuiButton: {
                    styleOverrides: {
                        root: ({ theme, ownerState }) => {
                            const baseStyles = {
                                padding: '10px 21px',
                                boxShadow: 'none',
                                borderRadius: '20px',
                                fontSize: 'calc(12px + (14 - 12) * ((100vw - 300px) / (1600 - 300)))',
                                fontWeight: '400',
                                textAlign: 'center',
                                textTransform: 'none',
                                lineHeight: '20px',
                                minWidth: 'max-content',
                                [theme.breakpoints.down('sm')]: {
                                    padding: '6px 14px',
                                    fontSize: 'calc(10px + (12 - 10) * ((100vw - 300px) / (1600 - 300)))',
                                },
                            };

                            if (ownerState.variant === 'contained' && ownerState.color === 'primary') {
                                return {
                                    ...baseStyles,
                                    color: theme.palette.common.white,
                                    background: `linear-gradient(270deg, ${lighten(theme.palette.primary.main, 0.3)} 0%, ${theme.palette.primary.main} 80%)`,
                                };
                            }

                            if (ownerState.variant === 'contained' && ownerState.color === 'secondary') {
                                return {
                                    ...baseStyles,
                                    color: theme.palette.common.white,
                                    backgroundColor: grey[800],
                                };
                            }

                            if (ownerState.variant === 'contained' && ownerState.color === 'blue') {
                                return {
                                    ...baseStyles,
                                    color: theme.palette.common.white,
                                    backgroundColor: theme.palette.common.darkBlue,
                                };
                            }

                            if (ownerState.variant === 'contained' && ownerState.color === 'red') {
                                return {
                                    ...baseStyles,
                                    color: theme.palette.common.white,
                                    backgroundColor: theme.palette.common.error,
                                };
                            }

                            if (ownerState.variant === 'outlined') {
                                return {
                                    ...baseStyles,
                                    color: theme.palette.grey[700],
                                    border: `1px solid ${theme.palette.grey[700]}`,
                                    backgroundColor: 'transparent',
                                };
                            }

                            if (ownerState.variant === 'transparent') {
                                return {
                                    ...baseStyles,
                                    color: theme.palette.text.primary,
                                    border: 'none',
                                    background: 'none',
                                };
                            }

                            return baseStyles; // fallback
                        },
                    },
                },
                MuiTable: {
                    styleOverrides: {
                        root: {
                            minWidth: '1064px',
                        },
                    },
                },
                MuiTableCell: {
                    styleOverrides: {
                        head: {
                            padding: '15px 6px',
                            borderBottom: `1px solid ${grey[300]}`,
                            lineHeight: '1rem',
                            color: grey[400],
                        },
                        body: {
                            fontSize: 'calc(12px + (14 - 12) * ((100vw - 300px) / (1600 - 300)))',
                            borderBottom: `1px solid ${grey[300]}`,
                            padding: '7px 10px',
                        },
                    },
                },
                MuiTextField: {
                    styleOverrides: {
                        root: ({ theme }) => ({
                            '& .MuiOutlinedInput-root': {
                                borderRadius: '4px',
                                '& fieldset': {
                                    borderColor: grey[500],
                                },
                                '&:hover fieldset': {
                                    borderColor: theme.palette.primary.main,
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: theme.palette.primary.main,
                                    borderWidth: '1px',
                                },
                            },
                        }),
                    },
                },
                MuiInputLabel: {
                    styleOverrides: {
                        root: {
                            color: grey[200],
                            fontSize: 'calc(12px + (14 - 12) * ((100vw - 300px) / (1600 - 300)))',
                            fontWeight: 400,
                            marginBottom: '8px',
                        },
                    },
                },
                MuiFormControlLabel: {
                    styleOverrides: {
                        label: {
                            color: grey[200],
                            fontSize: 'calc(12px + (14 - 12) * ((100vw - 300px) / (1600 - 300)))',
                            fontWeight: 400,
                            letterSpacing: '-0.28px',
                        },
                    },
                },
                MuiCheckbox: {
                    styleOverrides: {
                        root: {
                            padding: '0 0 0 9px',
                            marginRight: '8px',
                            color: grey[500],
                        },
                    },
                },
                MuiDialog: {
                    styleOverrides: {
                        paper: {
                            backgroundColor: primary.card,
                            border: `1px solid ${grey[100]}`,
                            borderRadius: '8px',
                            width: '100%',
                            maxWidth: '726px',
                            margin: '0 auto',
                        },
                    },
                },
                MuiDialogTitle: {
                    styleOverrides: {
                        root: {
                            borderBottom: `1px solid ${grey[100]}`,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            padding: '16px 20px',
                        },
                    },
                },
                MuiTreeItem: {
                    styleOverrides: {
                        content: {
                            '& .MuiTreeItem-label': {
                                backgroundColor: primary.dark,
                                borderRadius: '26px',
                                padding: '5px 16px',
                                fontSize: '12px',
                                width: 'fit-content',
                                overflow: 'visible',
                                maxWidth: '180px',
                                left:'-18px'
                            },
                            '&.Mui-selected .MuiTreeItem-label': {
                                borderRadius: '26px',
                                background: `linear-gradient(270deg,${primary.dark},${primary.dark} 5%, ${darken(primary.main, 0.1)})`,
                            },
                        },
                    },
                },
            },
        }),
        []
    );

    const theme = createTheme(memoizedValue);

    return (
        <MuiThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </MuiThemeProvider>
    );
}

ThemeProvider.propTypes = {
    children: PropTypes.node,
};