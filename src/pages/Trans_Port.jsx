import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  Chip,
} from "@mui/material";
import {
  CheckCircle,
  AlertTriangle,
  Wrench,
  Train,
  Bus,
  Bike,
  Car,
} from "lucide-react";
import { useSelector } from "react-redux";

// helper icons
const getVehicleIcon = (type) => {
  switch (type) {
    case "bus":
      return <Bus size={18} />;
    case "tram":
    case "train":
      return <Train size={18} />;
    case "bike":
      return <Bike size={18} />;
    case "car":
      return <Car size={18} />;
    default:
      return null;
  }
};

const STATUS_ICONS_MAP = {
  "On Time": CheckCircle,
  Delayed: AlertTriangle,
  Maintenance: Wrench,
};

const getStatusIcon = (status) => {
  const Icon = STATUS_ICONS_MAP[status];
  return Icon ? <Icon size={16} strokeWidth={1.8} /> : null;
};

const getStatusColor = (status) => {
  if (status === "On Time") return "success";
  if (status === "Delayed") return "error";
  if (status === "Maintenance") return "warning";
  return "default";
};

export default function TransportTable() {
  const transportData = useSelector((state) => state.transport.data);

  return (
    <TableContainer component={Paper} sx={{ borderRadius: 3 }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Vehicle</TableCell>
            <TableCell>Line</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Location</TableCell>
            <TableCell>Next Stop</TableCell>
            <TableCell>Updated</TableCell>
            <TableCell>Occupancy</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {transportData.map((item) => {
            const occupancyValue = parseInt(item.occupancy, 10);

            return (
              <TableRow key={item.id} hover>
                <TableCell>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box
                      p={1}
                      borderRadius={1}
                      border="1px solid"
                      borderColor="success.light"
                      color="success.main"
                    >
                      {getVehicleIcon(item.icon)}
                    </Box>
                    <Typography variant="body2" fontWeight={500}>
                      {item.vehicle}
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>{item.line}</TableCell>
                <TableCell>
                  <Chip
                    icon={getStatusIcon(item.status)}
                    label={item.status}
                    color={getStatusColor(item.status)}
                    size="small"
                  />
                </TableCell>
                <TableCell>{item.location}</TableCell>
                <TableCell>{item.nextStop}</TableCell>
                <TableCell>{item.lastUpdated}</TableCell>
                <TableCell>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box
                      flex={1}
                      height={6}
                      borderRadius={999}
                      bgcolor="grey.300"
                      overflow="hidden"
                    >
                      <Box
                        height="100%"
                        width={`${occupancyValue}%`}
                        borderRadius={999}
                        sx={{
                          bgcolor:
                            occupancyValue > 80
                              ? "error.main"
                              : occupancyValue > 60
                              ? "warning.main"
                              : "success.main",
                          transition: "width 0.4s ease",
                        }}
                      />
                    </Box>
                    <Typography variant="caption" color="text.secondary">
                      {item.occupancy}
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
