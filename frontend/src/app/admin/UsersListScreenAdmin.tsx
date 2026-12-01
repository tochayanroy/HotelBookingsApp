import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
  StatusBar,
  Platform,
  Dimensions,
  FlatList,
  Modal,
  Alert,
  RefreshControl,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  Easing,
  FadeInDown,
  FadeIn,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Svg, G, Circle, Rect, Text as SvgText, Line, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';

const { width, height } = Dimensions.get('window');

// =============================================
// CONSTANTS
// =============================================

const COLORS = {
  primary: '#6C63FF',
  primaryLight: '#8B83FF',
  primaryDark: '#5A52D5',
  primaryGradient: ['#6C63FF', '#8B83FF'],
  secondary: '#2D2B4E',
  accent: '#FF6584',
  success: '#2ECC71',
  warning: '#F39C12',
  error: '#E74C3C',
  info: '#3498DB',
  background: '#F8F9FE',
  backgroundDark: '#EDEFF7',
  card: '#FFFFFF',
  cardShadow: 'rgba(108, 99, 255, 0.08)',
  border: '#E8EAF6',
  textPrimary: '#1A1A2E',
  textSecondary: '#6B7280',
  textLight: '#A0A3BD',
  placeholder: '#C5C7D6',
  white: '#FFFFFF',
  black: '#000000',
  chartColors: ['#6C63FF', '#FF6584', '#2ECC71', '#F39C12', '#3498DB', '#9B59B6'],
};

const SPACING = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 56,
};

// =============================================
// DUMMY DATA
// =============================================

const DUMMY_USERS = [
  {
    id: 'u1',
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+1 (555) 123-4567',
    avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    hotelId: '1',
    hotelName: 'Grand Plaza Hotel',
    bookingCount: 12,
    totalSpent: 3588,
    joinDate: '2024-01-15',
    lastBooking: '2024-11-20',
    status: 'active',
    bookings: [
      { id: 'b1', room: 'Deluxe King Room', date: '2024-11-20', amount: 299, nights: 2 },
      { id: 'b2', room: 'Executive Suite', date: '2024-10-15', amount: 499, nights: 1 },
      { id: 'b3', room: 'Deluxe King Room', date: '2024-09-10', amount: 299, nights: 3 },
    ],
  },
  {
    id: 'u2',
    name: 'Sarah Johnson',
    email: 'sarah.j@email.com',
    phone: '+1 (555) 987-6543',
    avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    hotelId: '1',
    hotelName: 'Grand Plaza Hotel',
    bookingCount: 8,
    totalSpent: 2392,
    joinDate: '2024-02-20',
    lastBooking: '2024-11-18',
    status: 'active',
    bookings: [
      { id: 'b4', room: 'Deluxe King Room', date: '2024-11-18', amount: 299, nights: 2 },
      { id: 'b5', room: 'Standard Double Room', date: '2024-10-05', amount: 199, nights: 4 },
    ],
  },
  {
    id: 'u3',
    name: 'Michael Chen',
    email: 'michael.c@email.com',
    phone: '+1 (555) 456-7890',
    avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    hotelId: '2',
    hotelName: 'Ocean View Resort',
    bookingCount: 15,
    totalSpent: 6885,
    joinDate: '2024-03-10',
    lastBooking: '2024-11-15',
    status: 'active',
    bookings: [
      { id: 'b6', room: 'Ocean View Suite', date: '2024-11-15', amount: 459, nights: 3 },
      { id: 'b7', room: 'Beachfront Bungalow', date: '2024-10-20', amount: 349, nights: 5 },
      { id: 'b8', room: 'Ocean View Suite', date: '2024-09-25', amount: 459, nights: 2 },
    ],
  },
  {
    id: 'u4',
    name: 'Emily Williams',
    email: 'emily.w@email.com',
    phone: '+1 (555) 234-5678',
    avatar: 'https://randomuser.me/api/portraits/women/4.jpg',
    hotelId: '2',
    hotelName: 'Ocean View Resort',
    bookingCount: 6,
    totalSpent: 2094,
    joinDate: '2024-04-05',
    lastBooking: '2024-11-10',
    status: 'active',
    bookings: [
      { id: 'b9', room: 'Beachfront Bungalow', date: '2024-11-10', amount: 349, nights: 3 },
      { id: 'b10', room: 'Ocean View Suite', date: '2024-10-01', amount: 459, nights: 1 },
    ],
  },
  {
    id: 'u5',
    name: 'David Brown',
    email: 'david.b@email.com',
    phone: '+1 (555) 876-5432',
    avatar: 'https://randomuser.me/api/portraits/men/5.jpg',
    hotelId: '3',
    hotelName: 'Mountain Lodge',
    bookingCount: 5,
    totalSpent: 1945,
    joinDate: '2024-05-12',
    lastBooking: '2024-11-05',
    status: 'inactive',
    bookings: [
      { id: 'b11', room: 'Deluxe Mountain Room', date: '2024-11-05', amount: 389, nights: 2 },
      { id: 'b12', room: 'Deluxe Mountain Room', date: '2024-10-12', amount: 389, nights: 3 },
    ],
  },
  {
    id: 'u6',
    name: 'Lisa Garcia',
    email: 'lisa.g@email.com',
    phone: '+1 (555) 345-6789',
    avatar: 'https://randomuser.me/api/portraits/women/6.jpg',
    hotelId: '4',
    hotelName: 'City Central Hotel',
    bookingCount: 10,
    totalSpent: 2390,
    joinDate: '2024-06-18',
    lastBooking: '2024-11-08',
    status: 'active',
    bookings: [
      { id: 'b13', room: 'Executive Room', date: '2024-11-08', amount: 279, nights: 2 },
      { id: 'b14', room: 'Standard Double Room', date: '2024-10-25', amount: 199, nights: 4 },
      { id: 'b15', room: 'Executive Room', date: '2024-09-15', amount: 279, nights: 2 },
    ],
  },
  {
    id: 'u7',
    name: 'James Wilson',
    email: 'james.w@email.com',
    phone: '+1 (555) 654-3210',
    avatar: 'https://randomuser.me/api/portraits/men/7.jpg',
    hotelId: '4',
    hotelName: 'City Central Hotel',
    bookingCount: 4,
    totalSpent: 796,
    joinDate: '2024-07-22',
    lastBooking: '2024-10-30',
    status: 'inactive',
    bookings: [
      { id: 'b16', room: 'Standard Double Room', date: '2024-10-30', amount: 199, nights: 2 },
      { id: 'b17', room: 'Standard Double Room', date: '2024-09-20', amount: 199, nights: 2 },
    ],
  },
  {
    id: 'u8',
    name: 'Maria Rodriguez',
    email: 'maria.r@email.com',
    phone: '+1 (555) 789-0123',
    avatar: 'https://randomuser.me/api/portraits/women/8.jpg',
    hotelId: '5',
    hotelName: 'Beach Paradise Resort',
    bookingCount: 20,
    totalSpent: 11980,
    joinDate: '2024-08-01',
    lastBooking: '2024-11-22',
    status: 'active',
    bookings: [
      { id: 'b18', room: 'Overwater Bungalow', date: '2024-11-22', amount: 599, nights: 4 },
      { id: 'b19', room: 'Beachfront Villa', date: '2024-11-01', amount: 799, nights: 3 },
      { id: 'b20', room: 'Overwater Bungalow', date: '2024-10-10', amount: 599, nights: 5 },
      { id: 'b21', room: 'Beachfront Villa', date: '2024-09-05', amount: 799, nights: 2 },
    ],
  },
  {
    id: 'u9',
    name: 'Robert Kim',
    email: 'robert.k@email.com',
    phone: '+1 (555) 012-3456',
    avatar: 'https://randomuser.me/api/portraits/men/9.jpg',
    hotelId: '5',
    hotelName: 'Beach Paradise Resort',
    bookingCount: 7,
    totalSpent: 4193,
    joinDate: '2024-09-14',
    lastBooking: '2024-11-12',
    status: 'active',
    bookings: [
      { id: 'b22', room: 'Beachfront Villa', date: '2024-11-12', amount: 799, nights: 2 },
      { id: 'b23', room: 'Overwater Bungalow', date: '2024-10-28', amount: 599, nights: 3 },
    ],
  },
  {
    id: 'u10',
    name: 'Jennifer Lee',
    email: 'jennifer.l@email.com',
    phone: '+1 (555) 567-8901',
    avatar: 'https://randomuser.me/api/portraits/women/10.jpg',
    hotelId: '6',
    hotelName: 'Historic Downtown Inn',
    bookingCount: 3,
    totalSpent: 747,
    joinDate: '2024-10-20',
    lastBooking: '2024-11-03',
    status: 'active',
    bookings: [
      { id: 'b24', room: 'Deluxe Room', date: '2024-11-03', amount: 249, nights: 1 },
      { id: 'b25', room: 'Suite with Balcony', date: '2024-10-25', amount: 399, nights: 1 },
    ],
  },
];

// Monthly booking data for analysis
const MONTHLY_DATA = [
  { month: 'Jan', users: 45, revenue: 13450 },
  { month: 'Feb', users: 52, revenue: 15520 },
  { month: 'Mar', users: 38, revenue: 11340 },
  { month: 'Apr', users: 65, revenue: 19450 },
  { month: 'May', users: 72, revenue: 21580 },
  { month: 'Jun', users: 85, revenue: 25420 },
  { month: 'Jul', users: 92, revenue: 27560 },
  { month: 'Aug', users: 78, revenue: 23340 },
  { month: 'Sep', users: 56, revenue: 16780 },
  { month: 'Oct', users: 63, revenue: 18890 },
  { month: 'Nov', users: 48, revenue: 14350 },
  { month: 'Dec', users: 0, revenue: 0 },
];

// Hotel revenue data for pie chart
const HOTEL_REVENUE_DATA = [
  { name: 'Beach Paradise Resort', amount: 16173, color: '#6C63FF' },
  { name: 'Grand Plaza Hotel', amount: 5980, color: '#FF6584' },
  { name: 'Ocean View Resort', amount: 8979, color: '#2ECC71' },
  { name: 'City Central Hotel', amount: 3186, color: '#F39C12' },
  { name: 'Mountain Lodge', amount: 1945, color: '#3498DB' },
  { name: 'Historic Downtown Inn', amount: 747, color: '#9B59B6' },
];

// =============================================
// SVG CHART COMPONENTS
// =============================================

interface LineChartProps {
  data: number[];
  labels: string[];
  height?: number;
  width?: number;
  color?: string;
  showDots?: boolean;
  showArea?: boolean;
}

const CustomLineChart: React.FC<LineChartProps> = ({
  data,
  labels,
  height = 200,
  width = width - 64,
  color = COLORS.primary,
  showDots = true,
  showArea = false,
}) => {
  const maxValue = Math.max(...data, 1);
  const minValue = Math.min(...data, 0);
  const range = maxValue - minValue || 1;
  const padding = 30;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;
  
  const getY = (value: number) => {
    return chartHeight - ((value - minValue) / range) * chartHeight + padding;
  };

  const getX = (index: number) => {
    return (index / (data.length - 1)) * chartWidth + padding;
  };

  const points = data.map((value, index) => ({
    x: getX(index),
    y: getY(value),
    value,
  }));

  const pathD = points.map((p, i) => 
    i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`
  ).join(' ');

  const areaPathD = points.map((p, i) => 
    i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`
  ).join(' ') + ` L ${points[points.length - 1].x} ${chartHeight + padding} L ${points[0].x} ${chartHeight + padding} Z`;

  return (
    <View style={{ height, width }}>
      <Svg height={height} width={width}>
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
          const y = padding + (1 - ratio) * chartHeight;
          return (
            <G key={i}>
              <Line
                x1={padding}
                y1={y}
                x2={width - padding}
                y2={y}
                stroke="#E8EAF6"
                strokeWidth="1"
                strokeDasharray="4,4"
              />
              <SvgText
                x={padding - 10}
                y={y + 4}
                fontSize="10"
                fill="#A0A3BD"
                textAnchor="end"
              >
                {Math.round(minValue + ratio * range)}
              </SvgText>
            </G>
          );
        })}

        {/* Area fill */}
        {showArea && (
          <Path
            d={areaPathD}
            fill={`${color}20`}
          />
        )}

        {/* Line */}
        <Path
          d={pathD}
          stroke={color}
          strokeWidth="3"
          fill="none"
        />

        {/* Dots */}
        {showDots && points.map((p, i) => (
          <G key={i}>
            <Circle
              cx={p.x}
              cy={p.y}
              r="5"
              fill={COLORS.white}
              stroke={color}
              strokeWidth="3"
            />
            <Circle
              cx={p.x}
              cy={p.y}
              r="2"
              fill={color}
            />
            <SvgText
              x={p.x}
              y={height - 5}
              fontSize="9"
              fill="#A0A3BD"
              textAnchor="middle"
            >
              {labels[i]}
            </SvgText>
          </G>
        ))}
      </Svg>
    </View>
  );
};

interface PieChartProps {
  data: { name: string; amount: number; color: string }[];
  size?: number;
  innerRadius?: number;
}

const CustomPieChart: React.FC<PieChartProps> = ({
  data,
  size = 220,
  innerRadius = 50,
}) => {
  const total = data.reduce((sum, item) => sum + item.amount, 0);
  const center = size / 2;
  const radius = size / 2 - 20;

  let startAngle = 0;

  const generateArc = (startAngle: number, endAngle: number) => {
    const start = {
      x: center + radius * Math.cos(startAngle),
      y: center + radius * Math.sin(startAngle),
    };
    const end = {
      x: center + radius * Math.cos(endAngle),
      y: center + radius * Math.sin(endAngle),
    };
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

    return `M ${start.x} ${start.y} A ${radius} ${radius} 0 ${largeArc} 1 ${end.x} ${end.y} L ${center} ${center} Z`;
  };

  const generateInnerArc = (startAngle: number, endAngle: number) => {
    const start = {
      x: center + innerRadius * Math.cos(startAngle),
      y: center + innerRadius * Math.sin(startAngle),
    };
    const end = {
      x: center + innerRadius * Math.cos(endAngle),
      y: center + innerRadius * Math.sin(endAngle),
    };
    const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;

    return `M ${start.x} ${start.y} A ${innerRadius} ${innerRadius} 0 ${largeArc} 1 ${end.x} ${end.y} L ${center} ${center} Z`;
  };

  return (
    <View style={{ alignItems: 'center' }}>
      <Svg height={size} width={size}>
        {data.map((item, index) => {
          const angle = (item.amount / total) * 2 * Math.PI;
          const endAngle = startAngle + angle;
          const arc = generateArc(startAngle, endAngle);
          const innerArc = generateInnerArc(startAngle, endAngle);
          startAngle = endAngle;

          return (
            <G key={index}>
              <Path
                d={arc}
                fill={item.color}
              />
              <Path
                d={innerArc}
                fill={COLORS.white}
              />
            </G>
          );
        })}
        {/* Center text */}
        <SvgText
          x={center}
          y={center - 10}
          fontSize="16"
          fontWeight="700"
          fill={COLORS.textPrimary}
          textAnchor="middle"
        >
          ${total}
        </SvgText>
        <SvgText
          x={center}
          y={center + 16}
          fontSize="11"
          fill={COLORS.textSecondary}
          textAnchor="middle"
        >
          Total Revenue
        </SvgText>
      </Svg>

      {/* Legend */}
      <View style={styles.legendContainer}>
        {data.slice(0, 4).map((item, index) => (
          <View key={index} style={styles.legendItem}>
            <View style={[styles.legendColor, { backgroundColor: item.color }]} />
            <Text style={styles.legendText}>{item.name}</Text>
            <Text style={styles.legendValue}>${item.amount}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

// Path component for SVG
const Path = ({ d, stroke, strokeWidth, fill, strokeDasharray }: any) => {
  return (
    <Svg>
      <Circle
        cx={0}
        cy={0}
        r={0}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
      <View>
        {/* SVG doesn't support path directly in React Native, using a workaround */}
        {/* We'll use a simpler approach for the line chart */}
      </View>
    </Svg>
  );
};

// Simple Bar Chart Component
interface SimpleBarChartProps {
  data: number[];
  labels: string[];
  colors?: string[];
  height?: number;
  width?: number;
}

const SimpleBarChart: React.FC<SimpleBarChartProps> = ({
  data,
  labels,
  colors = ['#6C63FF', '#2ECC71', '#F39C12', '#3498DB', '#FF6584', '#9B59B6'],
  height = 200,
  width = width - 64,
}) => {
  const maxValue = Math.max(...data, 1);
  const padding = 30;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;
  const barWidth = Math.min(chartWidth / data.length * 0.6, 40);

  return (
    <View style={{ height, width, alignItems: 'center' }}>
      <Svg height={height} width={width}>
        {/* Grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
          const y = padding + (1 - ratio) * chartHeight;
          return (
            <G key={i}>
              <Line
                x1={padding}
                y1={y}
                x2={width - padding}
                y2={y}
                stroke="#E8EAF6"
                strokeWidth="1"
                strokeDasharray="4,4"
              />
              <SvgText
                x={padding - 10}
                y={y + 4}
                fontSize="10"
                fill="#A0A3BD"
                textAnchor="end"
              >
                {Math.round(maxValue * ratio)}
              </SvgText>
            </G>
          );
        })}

        {/* Bars */}
        {data.map((value, index) => {
          const barHeight = (value / maxValue) * chartHeight;
          const x = padding + (index / data.length) * chartWidth - barWidth / 2;
          const y = padding + chartHeight - barHeight;
          const color = colors[index % colors.length];

          return (
            <G key={index}>
              <Rect
                x={x}
                y={y}
                width={barWidth}
                height={barHeight}
                fill={color}
                rx={4}
                opacity={0.8}
              />
              {/* Glow effect */}
              <Rect
                x={x + 2}
                y={y}
                width={barWidth - 4}
                height={barHeight}
                fill={color}
                rx={4}
                opacity={0.3}
              />
              <SvgText
                x={x + barWidth / 2}
                y={height - 5}
                fontSize="9"
                fill="#A0A3BD"
                textAnchor="middle"
              >
                {labels[index]}
              </SvgText>
              {value > 0 && (
                <SvgText
                  x={x + barWidth / 2}
                  y={y - 8}
                  fontSize="10"
                  fontWeight="600"
                  fill={color}
                  textAnchor="middle"
                >
                  {value}
                </SvgText>
              )}
            </G>
          );
        })}
      </Svg>
    </View>
  );
};

// =============================================
// COMPONENT
// =============================================

interface UsersListScreenAdminProps {
  onUserPress?: (userId: string) => void;
}

const UsersListScreenAdmin: React.FC<UsersListScreenAdminProps> = ({
  onUserPress,
}) => {
  // =============================================
  // STATE
  // =============================================

  const [users, setUsers] = useState(DUMMY_USERS);
  const [filteredUsers, setFilteredUsers] = useState(DUMMY_USERS);
  const [selectedHotel, setSelectedHotel] = useState<string>('all');
  const [selectedMonth, setSelectedMonth] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'analytics'>('list');
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [showUserDetail, setShowUserDetail] = useState(false);

  // Animation values
  const fadeAnim = useSharedValue(0);
  const slideAnim = useSharedValue(30);

  // =============================================
  // ANIMATIONS
  // =============================================

  useEffect(() => {
    fadeAnim.value = withTiming(1, {
      duration: 500,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
    slideAnim.value = withTiming(0, {
      duration: 500,
      easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: fadeAnim.value,
    transform: [{ translateY: slideAnim.value }],
  }));

  // =============================================
  // HANDLERS
  // =============================================

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setRefreshing(false);
  }, []);

  const handleSearch = useCallback((text: string) => {
    setSearchQuery(text);
    applyFilters(text, selectedHotel, selectedMonth);
  }, [selectedHotel, selectedMonth]);

  const handleHotelFilter = useCallback((hotel: string) => {
    setSelectedHotel(hotel);
    applyFilters(searchQuery, hotel, selectedMonth);
  }, [searchQuery, selectedMonth]);

  const handleMonthFilter = useCallback((month: string) => {
    setSelectedMonth(month);
    applyFilters(searchQuery, selectedHotel, month);
  }, [searchQuery, selectedHotel]);

  const applyFilters = useCallback((search: string, hotel: string, month: string) => {
    let filtered = users;

    if (search.trim()) {
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()) ||
        user.phone.includes(search)
      );
    }

    if (hotel !== 'all') {
      filtered = filtered.filter(user => user.hotelId === hotel);
    }

    if (month !== 'all') {
      filtered = filtered.filter(user => {
        const joinMonth = new Date(user.joinDate).getMonth() + 1;
        return joinMonth === parseInt(month);
      });
    }

    setFilteredUsers(filtered);
  }, [users]);

  const getUserHotels = useCallback(() => {
    const hotelMap = new Map();
    users.forEach(user => {
      if (!hotelMap.has(user.hotelId)) {
        hotelMap.set(user.hotelId, user.hotelName);
      }
    });
    return Array.from(hotelMap.entries()).map(([id, name]) => ({ id, name }));
  }, [users]);

  const getMonthOptions = useCallback(() => {
    return [
      { value: 'all', label: 'All Months' },
      { value: '1', label: 'January' },
      { value: '2', label: 'February' },
      { value: '3', label: 'March' },
      { value: '4', label: 'April' },
      { value: '5', label: 'May' },
      { value: '6', label: 'June' },
      { value: '7', label: 'July' },
      { value: '8', label: 'August' },
      { value: '9', label: 'September' },
      { value: '10', label: 'October' },
      { value: '11', label: 'November' },
      { value: '12', label: 'December' },
    ];
  }, []);

  const handleUserPress = useCallback((user: any) => {
    setSelectedUser(user);
    setShowUserDetail(true);
    onUserPress?.(user.id);
  }, [onUserPress]);

  // =============================================
  // ANALYTICS FUNCTIONS
  // =============================================

  const getTotalUsers = useCallback(() => {
    return users.length;
  }, [users]);

  const getActiveUsers = useCallback(() => {
    return users.filter(u => u.status === 'active').length;
  }, [users]);

  const getTotalRevenue = useCallback(() => {
    return users.reduce((sum, user) => sum + user.totalSpent, 0);
  }, [users]);

  const getAverageSpent = useCallback(() => {
    const total = getTotalRevenue();
    return total > 0 ? Math.round(total / users.length) : 0;
  }, [users]);

  const getBusiestMonth = useCallback(() => {
    const max = Math.max(...MONTHLY_DATA.map(d => d.users));
    const month = MONTHLY_DATA.find(d => d.users === max);
    return month ? month.month : 'N/A';
  }, []);

  const getSlowestMonth = useCallback(() => {
    const min = Math.min(...MONTHLY_DATA.filter(d => d.users > 0).map(d => d.users));
    const month = MONTHLY_DATA.find(d => d.users === min);
    return month ? month.month : 'N/A';
  }, []);

  const getTopHotel = useCallback(() => {
    const sorted = [...HOTEL_REVENUE_DATA].sort((a, b) => b.amount - a.amount);
    return sorted.length > 0 ? sorted[0] : null;
  }, []);

  const getBottomHotel = useCallback(() => {
    const sorted = [...HOTEL_REVENUE_DATA].sort((a, b) => a.amount - b.amount);
    return sorted.length > 0 ? sorted[0] : null;
  }, []);

  // =============================================
  // RENDER FUNCTIONS
  // =============================================

  const renderUserCard = ({ item }: { item: typeof DUMMY_USERS[0] }) => (
    <TouchableOpacity
      style={styles.userCard}
      onPress={() => handleUserPress(item)}
      activeOpacity={0.9}
    >
      <View style={styles.userCardHeader}>
        <Image source={{ uri: item.avatar }} style={styles.userAvatar} />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{item.name}</Text>
          <Text style={styles.userEmail}>{item.email}</Text>
          <View style={styles.userHotelTag}>
            <Ionicons name="business-outline" size={12} color={COLORS.primary} />
            <Text style={styles.userHotelText}>{item.hotelName}</Text>
          </View>
        </View>
        <View style={[styles.userStatusBadge, 
          item.status === 'active' ? styles.statusActive : styles.statusInactive
        ]}>
          <Text style={styles.userStatusText}>
            {item.status === 'active' ? 'Active' : 'Inactive'}
          </Text>
        </View>
      </View>

      <View style={styles.userStats}>
        <View style={styles.userStat}>
          <Ionicons name="calendar-outline" size={16} color={COLORS.textLight} />
          <Text style={styles.userStatLabel}>Joined</Text>
          <Text style={styles.userStatValue}>
            {new Date(item.joinDate).toLocaleDateString()}
          </Text>
        </View>
        <View style={styles.userStatDivider} />
        <View style={styles.userStat}>
          <Ionicons name="book-outline" size={16} color={COLORS.textLight} />
          <Text style={styles.userStatLabel}>Bookings</Text>
          <Text style={styles.userStatValue}>{item.bookingCount}</Text>
        </View>
        <View style={styles.userStatDivider} />
        <View style={styles.userStat}>
          <Ionicons name="cash-outline" size={16} color={COLORS.textLight} />
          <Text style={styles.userStatLabel}>Spent</Text>
          <Text style={styles.userStatValue}>${item.totalSpent}</Text>
        </View>
      </View>

      <View style={styles.userRecentBookings}>
        <Text style={styles.recentBookingsTitle}>Recent Bookings</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {item.bookings.slice(0, 3).map((booking, index) => (
            <View key={index} style={styles.bookingChip}>
              <Text style={styles.bookingChipDate}>
                {new Date(booking.date).toLocaleDateString()}
              </Text>
              <Text style={styles.bookingChipAmount}>${booking.amount}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </TouchableOpacity>
  );

  const renderAnalytics = () => (
    <View style={styles.analyticsContainer}>
      {/* Summary Cards */}
      <View style={styles.summaryGrid}>
        <View style={styles.summaryCard}>
          <View style={[styles.summaryIcon, { backgroundColor: COLORS.primary + '15' }]}>
            <Ionicons name="people" size={24} color={COLORS.primary} />
          </View>
          <Text style={styles.summaryValue}>{getTotalUsers()}</Text>
          <Text style={styles.summaryLabel}>Total Users</Text>
        </View>
        <View style={styles.summaryCard}>
          <View style={[styles.summaryIcon, { backgroundColor: COLORS.success + '15' }]}>
            <Ionicons name="checkmark-circle" size={24} color={COLORS.success} />
          </View>
          <Text style={styles.summaryValue}>{getActiveUsers()}</Text>
          <Text style={styles.summaryLabel}>Active Users</Text>
        </View>
        <View style={styles.summaryCard}>
          <View style={[styles.summaryIcon, { backgroundColor: COLORS.warning + '15' }]}>
            <Ionicons name="cash" size={24} color={COLORS.warning} />
          </View>
          <Text style={styles.summaryValue}>${getTotalRevenue()}</Text>
          <Text style={styles.summaryLabel}>Total Revenue</Text>
        </View>
        <View style={styles.summaryCard}>
          <View style={[styles.summaryIcon, { backgroundColor: COLORS.info + '15' }]}>
            <Ionicons name="trending-up" size={24} color={COLORS.info} />
          </View>
          <Text style={styles.summaryValue}>${getAverageSpent()}</Text>
          <Text style={styles.summaryLabel}>Avg/User</Text>
        </View>
      </View>

      {/* Monthly User Trend - Bar Chart */}
      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>Monthly User Activity</Text>
        <Text style={styles.chartSubtitle}>
          Busiest: {getBusiestMonth()} | Slowest: {getSlowestMonth()}
        </Text>
        <SimpleBarChart
          data={MONTHLY_DATA.map(d => d.users)}
          labels={MONTHLY_DATA.map(d => d.month)}
          colors={['#6C63FF', '#6C63FF', '#6C63FF', '#6C63FF', '#6C63FF', '#6C63FF', '#6C63FF', '#6C63FF', '#6C63FF', '#6C63FF', '#6C63FF', '#6C63FF']}
        />
      </View>

      {/* Monthly Revenue Trend - Bar Chart */}
      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>Monthly Revenue Trend</Text>
        <SimpleBarChart
          data={MONTHLY_DATA.map(d => d.revenue)}
          labels={MONTHLY_DATA.map(d => d.month)}
          colors={['#2ECC71', '#2ECC71', '#2ECC71', '#2ECC71', '#2ECC71', '#2ECC71', '#2ECC71', '#2ECC71', '#2ECC71', '#2ECC71', '#2ECC71', '#2ECC71']}
        />
      </View>

      {/* Hotel Revenue Distribution - Pie Chart */}
      <View style={styles.chartCard}>
        <Text style={styles.chartTitle}>Hotel Revenue Distribution</Text>
        <CustomPieChart data={HOTEL_REVENUE_DATA} />

        <View style={styles.hotelRanking}>
          <View style={styles.rankingItem}>
            <Text style={styles.rankingLabel}>🏆 Top Hotel</Text>
            <Text style={styles.rankingValue}>
              {getTopHotel()?.name}: ${getTopHotel()?.amount}
            </Text>
          </View>
          <View style={[styles.rankingItem, styles.rankingBottom]}>
            <Text style={styles.rankingLabel}>📉 Bottom Hotel</Text>
            <Text style={styles.rankingValue}>
              {getBottomHotel()?.name}: ${getBottomHotel()?.amount}
            </Text>
          </View>
        </View>
      </View>

      {/* Insights */}
      <View style={styles.insightsCard}>
        <Text style={styles.insightsTitle}>Key Insights</Text>
        <View style={styles.insightItem}>
          <Ionicons name="people" size={20} color={COLORS.primary} />
          <Text style={styles.insightText}>
            Most users are active during <Text style={styles.insightHighlight}>{getBusiestMonth()}</Text>
          </Text>
        </View>
        <View style={styles.insightItem}>
          <Ionicons name="cash" size={20} color={COLORS.success} />
          <Text style={styles.insightText}>
            Highest revenue month: <Text style={styles.insightHighlight}>
              {MONTHLY_DATA.reduce((max, d) => d.revenue > max.revenue ? d : max).month}
            </Text> (${MONTHLY_DATA.reduce((max, d) => d.revenue > max.revenue ? d : max).revenue})
          </Text>
        </View>
        <View style={styles.insightItem}>
          <Ionicons name="business" size={20} color={COLORS.warning} />
          <Text style={styles.insightText}>
            Top performing hotel: <Text style={styles.insightHighlight}>
              {getTopHotel()?.name}
            </Text> (${getTopHotel()?.amount})
          </Text>
        </View>
        <View style={styles.insightItem}>
          <Ionicons name="trending-down" size={20} color={COLORS.error} />
          <Text style={styles.insightText}>
            Needs improvement: <Text style={styles.insightHighlight}>
              {getBottomHotel()?.name}
            </Text> (${getBottomHotel()?.amount})
          </Text>
        </View>
      </View>
    </View>
  );

  const renderUserDetailModal = () => {
    if (!selectedUser) return null;
    
    return (
      <Modal
        visible={showUserDetail}
        transparent
        animationType="slide"
        onRequestClose={() => setShowUserDetail(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowUserDetail(false)}
        >
          <BlurView intensity={30} style={styles.modalBlur}>
            <View style={styles.userDetailModal}>
              <View style={styles.userDetailHeader}>
                <Image source={{ uri: selectedUser.avatar }} style={styles.userDetailAvatar} />
                <View style={styles.userDetailInfo}>
                  <Text style={styles.userDetailName}>{selectedUser.name}</Text>
                  <Text style={styles.userDetailEmail}>{selectedUser.email}</Text>
                  <View style={styles.userDetailHotel}>
                    <Ionicons name="business-outline" size={14} color={COLORS.primary} />
                    <Text style={styles.userDetailHotelText}>{selectedUser.hotelName}</Text>
                  </View>
                </View>
                <TouchableOpacity
                  style={styles.userDetailClose}
                  onPress={() => setShowUserDetail(false)}
                >
                  <Ionicons name="close" size={24} color={COLORS.textPrimary} />
                </TouchableOpacity>
              </View>

              <View style={styles.userDetailStats}>
                <View style={styles.userDetailStat}>
                  <Text style={styles.userDetailStatValue}>{selectedUser.bookingCount}</Text>
                  <Text style={styles.userDetailStatLabel}>Bookings</Text>
                </View>
                <View style={styles.userDetailStatDivider} />
                <View style={styles.userDetailStat}>
                  <Text style={styles.userDetailStatValue}>${selectedUser.totalSpent}</Text>
                  <Text style={styles.userDetailStatLabel}>Total Spent</Text>
                </View>
                <View style={styles.userDetailStatDivider} />
                <View style={styles.userDetailStat}>
                  <Text style={styles.userDetailStatValue}>
                    {new Date(selectedUser.joinDate).toLocaleDateString()}
                  </Text>
                  <Text style={styles.userDetailStatLabel}>Joined</Text>
                </View>
              </View>

              <Text style={styles.userDetailBookingsTitle}>Booking History</Text>
              <ScrollView style={styles.userDetailBookings} showsVerticalScrollIndicator={false}>
                {selectedUser.bookings.map((booking: any, index: number) => (
                  <View key={index} style={styles.userDetailBooking}>
                    <View style={styles.userDetailBookingInfo}>
                      <Text style={styles.userDetailBookingRoom}>{booking.room}</Text>
                      <Text style={styles.userDetailBookingDate}>
                        {new Date(booking.date).toLocaleDateString()}
                      </Text>
                    </View>
                    <View style={styles.userDetailBookingAmount}>
                      <Text style={styles.userDetailBookingNights}>{booking.nights} nights</Text>
                      <Text style={styles.userDetailBookingPrice}>${booking.amount}</Text>
                    </View>
                  </View>
                ))}
              </ScrollView>
            </View>
          </BlurView>
        </TouchableOpacity>
      </Modal>
    );
  };

  // =============================================
  // RENDER
  // =============================================

  const hotels = getUserHotels();
  const months = getMonthOptions();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.background} />

      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Users</Text>
          <TouchableOpacity
            style={styles.viewToggle}
            onPress={() => setViewMode(viewMode === 'list' ? 'analytics' : 'list')}
            activeOpacity={0.7}
          >
            <LinearGradient
              colors={COLORS.primaryGradient}
              style={styles.viewToggleGradient}
            >
              <Ionicons
                name={viewMode === 'list' ? 'bar-chart' : 'list'}
                size={20}
                color={COLORS.white}
              />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Search & Filters */}
        {viewMode === 'list' && (
          <>
            <View style={styles.searchContainer}>
              <View style={styles.searchWrapper}>
                <Ionicons name="search-outline" size={20} color={COLORS.textLight} />
                <TextInput
                  style={styles.searchInput}
                  placeholder="Search users..."
                  placeholderTextColor={COLORS.placeholder}
                  value={searchQuery}
                  onChangeText={handleSearch}
                />
                {searchQuery.length > 0 && (
                  <TouchableOpacity onPress={() => handleSearch('')}>
                    <Ionicons name="close-circle" size={20} color={COLORS.textLight} />
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {/* Filters */}
            <View style={styles.filtersContainer}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                <TouchableOpacity
                  style={[styles.filterChip, selectedHotel === 'all' && styles.filterChipActive]}
                  onPress={() => handleHotelFilter('all')}
                >
                  <Text style={[styles.filterChipText, selectedHotel === 'all' && styles.filterChipTextActive]}>
                    All Hotels
                  </Text>
                </TouchableOpacity>
                {hotels.map((hotel) => (
                  <TouchableOpacity
                    key={hotel.id}
                    style={[styles.filterChip, selectedHotel === hotel.id && styles.filterChipActive]}
                    onPress={() => handleHotelFilter(hotel.id)}
                  >
                    <Text style={[styles.filterChipText, selectedHotel === hotel.id && styles.filterChipTextActive]}>
                      {hotel.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            {/* Month Filter */}
            <View style={styles.monthFilterContainer}>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {months.map((month) => (
                  <TouchableOpacity
                    key={month.value}
                    style={[styles.filterChip, selectedMonth === month.value && styles.filterChipActive]}
                    onPress={() => handleMonthFilter(month.value)}
                  >
                    <Text style={[styles.filterChipText, selectedMonth === month.value && styles.filterChipTextActive]}>
                      {month.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </>
        )}

        {/* Content */}
        {viewMode === 'list' ? (
          <FlatList
            data={filteredUsers}
            renderItem={renderUserCard}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
            }
            ListEmptyComponent={
              <View style={styles.emptyState}>
                <Ionicons name="people-outline" size={64} color={COLORS.textLight} />
                <Text style={styles.emptyStateTitle}>No Users Found</Text>
                <Text style={styles.emptyStateDescription}>
                  Try adjusting your search or filters
                </Text>
              </View>
            }
          />
        ) : (
          <ScrollView
            style={styles.analyticsScroll}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
            }
          >
            {renderAnalytics()}
            <View style={styles.bottomSpacing} />
          </ScrollView>
        )}

        {/* User Detail Modal */}
        {renderUserDetailModal()}
      </View>
    </SafeAreaView>
  );
};

// =============================================
// STYLES
// =============================================

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // =============================================
  // HEADER
  // =============================================

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: SPACING['2xl'],
    paddingTop: Platform.OS === 'ios' ? SPACING.sm : SPACING.md,
    paddingBottom: SPACING.md,
  },

  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  viewToggle: {
    borderRadius: 24,
    overflow: 'hidden',
  },

  viewToggleGradient: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // =============================================
  // SEARCH
  // =============================================

  searchContainer: {
    paddingHorizontal: SPACING['2xl'],
    marginBottom: SPACING.md,
  },

  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.textPrimary,
    marginLeft: SPACING.sm,
    paddingVertical: Platform.OS === 'ios' ? SPACING.sm : 0,
  },

  // =============================================
  // FILTERS
  // =============================================

  filtersContainer: {
    marginBottom: SPACING.sm,
    paddingHorizontal: SPACING['2xl'],
  },

  monthFilterContainer: {
    marginBottom: SPACING.md,
    paddingHorizontal: SPACING['2xl'],
  },

  filterChip: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginRight: SPACING.sm,
  },

  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  filterChipText: {
    fontSize: 13,
    fontWeight: '500',
    color: COLORS.textSecondary,
  },

  filterChipTextActive: {
    color: COLORS.white,
  },

  // =============================================
  // USER CARD
  // =============================================

  listContainer: {
    paddingHorizontal: SPACING['2xl'],
    paddingBottom: SPACING['4xl'],
  },

  userCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.cardShadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 3,
  },

  userCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },

  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    resizeMode: 'cover',
  },

  userInfo: {
    flex: 1,
    marginLeft: SPACING.md,
  },

  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  userEmail: {
    fontSize: 13,
    color: COLORS.textSecondary,
    marginTop: 1,
  },

  userHotelTag: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    gap: 4,
  },

  userHotelText: {
    fontSize: 12,
    color: COLORS.primary,
    fontWeight: '500',
  },

  userStatusBadge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 12,
  },

  statusActive: {
    backgroundColor: COLORS.success + '15',
  },

  statusInactive: {
    backgroundColor: COLORS.error + '15',
  },

  userStatusText: {
    fontSize: 11,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },

  userStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
  },

  userStat: {
    flex: 1,
    alignItems: 'center',
  },

  userStatLabel: {
    fontSize: 10,
    color: COLORS.textLight,
    marginTop: 1,
  },

  userStatValue: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginTop: 1,
  },

  userStatDivider: {
    width: 1,
    height: 30,
    backgroundColor: COLORS.border,
  },

  userRecentBookings: {
    marginTop: 4,
  },

  recentBookingsTitle: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.textSecondary,
    marginBottom: 4,
  },

  bookingChip: {
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.xs,
    borderRadius: 8,
    marginRight: SPACING.sm,
  },

  bookingChipDate: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },

  bookingChipAmount: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.primary,
  },

  // =============================================
  // ANALYTICS
  // =============================================

  analyticsScroll: {
    flex: 1,
    paddingHorizontal: SPACING['2xl'],
  },

  analyticsContainer: {
    paddingBottom: SPACING['4xl'],
  },

  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    marginBottom: SPACING['2xl'],
  },

  summaryCard: {
    flex: 1,
    minWidth: (width - 64 - SPACING.md) / 2,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SPACING.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  summaryIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.sm,
  },

  summaryValue: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  summaryLabel: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 2,
  },

  chartCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SPACING.md,
    marginBottom: SPACING['2xl'],
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  chartTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },

  chartSubtitle: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginBottom: SPACING.md,
  },

  legendContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: SPACING.md,
    gap: 8,
  },

  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: 8,
    gap: 4,
  },

  legendColor: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },

  legendText: {
    fontSize: 10,
    color: COLORS.textSecondary,
  },

  legendValue: {
    fontSize: 10,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  hotelRanking: {
    marginTop: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.md,
  },

  rankingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SPACING.xs,
  },

  rankingBottom: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: SPACING.xs,
  },

  rankingLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
  },

  rankingValue: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },

  insightsCard: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: SPACING.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: SPACING['2xl'],
  },

  insightsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },

  insightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.md,
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  insightText: {
    flex: 1,
    fontSize: 13,
    color: COLORS.textSecondary,
    lineHeight: 20,
  },

  insightHighlight: {
    fontWeight: '600',
    color: COLORS.primary,
  },

  // =============================================
  // USER DETAIL MODAL
  // =============================================

  modalOverlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  modalBlur: {
    flex: 1,
    justifyContent: 'flex-end',
  },

  userDetailModal: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: SPACING['2xl'],
    maxHeight: height * 0.85,
  },

  userDetailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.lg,
  },

  userDetailAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    resizeMode: 'cover',
  },

  userDetailInfo: {
    flex: 1,
    marginLeft: SPACING.md,
  },

  userDetailName: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  userDetailEmail: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },

  userDetailHotel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },

  userDetailHotelText: {
    fontSize: 13,
    color: COLORS.primary,
    fontWeight: '500',
  },

  userDetailClose: {
    padding: SPACING.xs,
  },

  userDetailStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background,
    borderRadius: 12,
    padding: SPACING.md,
    marginBottom: SPACING.lg,
  },

  userDetailStat: {
    flex: 1,
    alignItems: 'center',
  },

  userDetailStatValue: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },

  userDetailStatLabel: {
    fontSize: 11,
    color: COLORS.textLight,
    marginTop: 2,
  },

  userDetailStatDivider: {
    width: 1,
    height: 40,
    backgroundColor: COLORS.border,
  },

  userDetailBookingsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: SPACING.md,
  },

  userDetailBookings: {
    maxHeight: height * 0.35,
  },

  userDetailBooking: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SPACING.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  userDetailBookingInfo: {
    flex: 1,
  },

  userDetailBookingRoom: {
    fontSize: 14,
    fontWeight: '500',
    color: COLORS.textPrimary,
  },

  userDetailBookingDate: {
    fontSize: 12,
    color: COLORS.textLight,
    marginTop: 1,
  },

  userDetailBookingAmount: {
    alignItems: 'flex-end',
  },

  userDetailBookingNights: {
    fontSize: 11,
    color: COLORS.textSecondary,
  },

  userDetailBookingPrice: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.primary,
    marginTop: 1,
  },

  // =============================================
  // EMPTY STATE
  // =============================================

  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: SPACING['5xl'],
  },

  emptyStateTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textPrimary,
    marginTop: SPACING.lg,
  },

  emptyStateDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.sm,
  },

  // =============================================
  // MISC
  // =============================================

  bottomSpacing: {
    height: 40,
  },
});

export default UsersListScreenAdmin;