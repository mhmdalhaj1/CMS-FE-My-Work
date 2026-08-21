import { useState } from 'react';
import { Box, Stack, Tab, Tabs, Typography } from '@mui/material';
import FollowUpRow from './components/FollowUpRow';
import { followUps } from './mock';

export default function FollowUps() {
    const [tab, setTab] = useState('all');

    const overdueItems = followUps.filter((item) => item.overdue);
    const upcomingItems = followUps.filter((item) => !item.overdue);

    return (
        <Box
            sx={{
                px: 2,
                pt: 1,
            }}
        >
            <Typography
                sx={{
                    fontSize: '0.55rem',
                    fontWeight: 400,
                    color: 'grey.500',
                    mb: 0.5,
                }}
            >
                Monday, July 7, 2026
            </Typography>

            <Typography
                sx={{
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: 'grey.900',
                    mb: 0.5,
                }}
            >
                Follow-ups
            </Typography>

            <Typography
                sx={{
                    fontSize: '0.62rem',
                    fontWeight: 400,
                    color: 'grey.500',
                    mb: 1,
                }}
            >
                Good morning, Amira. You have 3 follow-ups due this week.
            </Typography>

            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 1,
                }}
            >
                <Tabs
                    value={tab}
                    onChange={(_, value) => setTab(value)}
                    TabIndicatorProps={{
                        style: { display: 'none' },
                    }}
                    sx={{
                        minHeight: 0,

                        '& .MuiTabs-flexContainer': {
                            gap: 0.7,
                        },

                        '& .MuiTab-root': {
                            textTransform: 'none',
                            fontWeight: 500,
                            fontSize: '0.58rem',
                            minHeight: 0,
                            minWidth: 'auto',
                            py: 0.35,
                            px: 1,
                            borderRadius: '14px',
                            border: '1px solid',
                            borderColor: 'grey.200',
                            color: 'grey.600',
                        },

                        '& .Mui-selected': {
                            color: '#fff !important',
                            bgcolor: '#ef233c',
                            borderColor: '#ef233c',
                        },
                    }}
                >
                    <Tab label={`All (${followUps.length})`} value="all" />

                    <Tab
                        label={`Overdue (${overdueItems.length})`}
                        value="overdue"
                    />

                    <Tab
                        label={`Upcoming (${upcomingItems.length})`}
                        value="upcoming"
                    />
                </Tabs>

                <Typography
                    sx={{
                        fontSize: '0.58rem',
                        color: 'grey.500',
                    }}
                >
                    {followUps.length} contacts
                </Typography>
            </Box>

            {(tab === 'all' || tab === 'overdue') && (
                <Box sx={{ mb: 2 }}>
                    <Stack
                        direction="row"
                        spacing={0.7}
                        alignItems="center"
                        sx={{ mb: 0.7 }}
                    >
                        <Typography
                            sx={{
                                fontSize: '0.65rem',
                                fontWeight: 700,
                                color: '#e11d2e',
                            }}
                        >
                            Overdue
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: '0.55rem',
                                color: '#e11d2e',
                            }}
                        >
                            {overdueItems.length}
                        </Typography>
                    </Stack>

                    <Stack spacing={1.2}>
                        {overdueItems.map((item) => (
                            <FollowUpRow key={item.id} item={item} />
                        ))}
                    </Stack>
                </Box>
            )}

            {(tab === 'all' || tab === 'upcoming') && (
                <Box>
                    <Stack
                        direction="row"
                        spacing={0.7}
                        alignItems="center"
                        sx={{ mb: 0.7 }}
                    >
                        <Typography
                            sx={{
                                fontSize: '0.65rem',
                                fontWeight: 700,
                                color: 'grey.900',
                            }}
                        >
                            Upcoming
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: '0.55rem',
                                color: 'grey.500',
                            }}
                        >
                            {upcomingItems.length}
                        </Typography>
                    </Stack>

                    <Stack spacing={1.2}>
                        {upcomingItems.map((item) => (
                            <FollowUpRow key={item.id} item={item} />
                        ))}
                    </Stack>
                </Box>
            )}
        </Box>
    );
}
