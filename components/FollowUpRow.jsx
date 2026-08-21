import { Avatar, Box, Button, Stack, Typography } from '@mui/material';
import MailOutlineOutlinedIcon from '@mui/icons-material/MailOutlineOutlined';
import CallOutlinedIcon from '@mui/icons-material/CallOutlined';
import CommonCard from '../../../components/Common/CommonCard';
import DashboardBadge from '../../../components/Common/DashboardBadge';

const ChannelIcon = ({ channel }) =>
    channel === 'Phone' ? (
        <CallOutlinedIcon sx={{ fontSize: 15, color: '#2FA46E' }} />
    ) : (
        <MailOutlineOutlinedIcon sx={{ fontSize: 15, color: '#3B82F6' }} />
    );

const FollowUpRow = ({ item }) => (
    <CommonCard>
        <Stack
            direction={{ xxs: 'column', sm: 'row' }}
            spacing={1.2}
            alignItems={{ xxs: 'flex-start', sm: 'center' }}
        >
            <Avatar
                sx={{
                    width: 28,
                    height: 28,
                    bgcolor: item.avatarBg || 'grey.100',
                    color: 'grey.700',
                    fontSize: '0.65rem',
                    fontWeight: 600,
                    flexShrink: 0,
                }}
            >
                {item.initials}
            </Avatar>

            <Box sx={{ flex: 1, minWidth: 0 }}>
                <Stack
                    direction="row"
                    spacing={1.2}
                    alignItems="center"
                    flexWrap="wrap"
                >
                    <Typography
                        sx={{
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            color: 'grey.900',
                        }}
                    >
                        {item.name}
                    </Typography>

                    <DashboardBadge
                        label={item.tag}
                        color={item.tagStyle.color}
                        bg={item.tagStyle.bg}
                    />

                    <Stack direction="row" spacing={0.5} alignItems="center">
                        <ChannelIcon channel={item.channel} />

                        <Typography
                            sx={{
                                fontSize: '0.75rem',
                                color:
                                    item.channel === 'Phone'
                                        ? '#2FA46E'
                                        : '#3B82F6',
                            }}
                        >
                            {item.channel}
                        </Typography>
                    </Stack>
                </Stack>

                <Typography
                    sx={{
                        fontSize: '0.6rem',
                        color: 'grey.500',
                        mt: 0.15,
                    }}
                >
                    {item.role}
                </Typography>

                <Box
                    sx={{
                        mt: 1,
                        bgcolor: '#F7F6F4',
                        borderRadius: '10px',
                        px: 1.2,
                        py: 0.8,
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: '0.65rem',
                            color: 'grey.700',
                            lineHeight: 1.4,
                        }}
                    >
                        {item.note}
                    </Typography>
                </Box>

                <Typography
                    sx={{
                        fontSize: '0.58rem',
                        color: 'grey.400',
                        mt: 0.6,
                    }}
                >
                    ◷ {item.due}
                </Typography>
            </Box>
        </Stack>

        <Box
            sx={{
                mt: 1,
                pt: 1,
                borderTop: '1px solid',
                borderColor: 'grey.100',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
            }}
        >
            <Stack direction="row" spacing={0.7}>
                <Button
                    size="small"
                    sx={{
                        border: '1px solid',
                        borderColor: 'dashboardBorder',
                        color: 'grey.700',
                        fontSize: '0.58rem',
                        fontWeight: 400,
                        textTransform: 'none',
                        borderRadius: '14px',
                        px: 1,
                        py: 0.2,
                        minWidth: 0,
                    }}
                >
                    ✧ Briefing
                </Button>

                <Button
                    size="small"
                    sx={{
                        border: '1px solid',
                        borderColor: 'dashboardBorder',
                        color: 'grey.700',
                        fontSize: '0.58rem',
                        fontWeight: 400,
                        textTransform: 'none',
                        borderRadius: '14px',
                        px: 1,
                        py: 0.2,
                        minWidth: 0,
                    }}
                >
                    ◷ Snooze
                </Button>
            </Stack>

            <Button
                size="small"
                sx={{
                    bgcolor: 'dashboardSuccess.softBg',
                    color: 'dashboardSuccess.main',
                    fontSize: '0.58rem',
                    fontWeight: 500,
                    textTransform: 'none',
                    borderRadius: '14px',
                    px: 1.2,
                    py: 0.2,
                    minWidth: 0,
                    '&:hover': {
                        bgcolor: 'dashboardSuccess.softBg',
                        opacity: 0.85,
                    },
                }}
            >
                ✓ Done
            </Button>
        </Box>
    </CommonCard>
);

export default FollowUpRow;
