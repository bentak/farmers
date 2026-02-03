import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  ArrowLeft, // Add ArrowLeft icon
  Bell,
  ChevronDown,
  CircleUser,
  Filter,
  Heart,
  MapPin,
  Plus,
  Search,
  Star
} from 'lucide-react-native';
import { useCallback, useState } from 'react';
import {
  Dimensions,
  Image,
  RefreshControl,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import {
  Text,
} from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';




const { width } = Dimensions.get('window');

// Use same Uber colors as HomeScreen
const UBER_PRIMARY = '#0A84FF';
const UBER_DARK = '#111827';
const UBER_WHITE = '#FFFFFF';
const UBER_SURFACE = '#F9FAFB';
const UBER_BORDER = '#E5E7EB';
const UBER_MUTED = '#6B7280';
const UBER_SUCCESS = '#10B981';
const UBER_WARNING = '#F59E0B';
const UBER_ACCENT = '#8B5CF6';

export default function MarketplaceScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [activeServiceTab, setActiveServiceTab] = useState('grid');
  const [showBackButton, setShowBackButton] = useState(false); // New state for back button

  const insets = useSafeAreaInsets();

  // Mock data - replace with real data
  const categories = [
    { name: 'All', count: '1,250' },
    { name: 'Sport', count: '248' },
    { name: 'Cruiser', count: '156' },
    { name: 'Electric', count: '312' },
    { name: 'Adventure', count: '89' },
  ];

  const listings = [
    {
      id: '1',
      title: 'Yamaha R1 2024',
      price: 18500,
      location: 'Tema, Ghana',
      image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc',
      seller: 'Alex M.',
      rating: 4.9,
      specs: '200HP • 1,200mi'
    },
    {
      id: '2',
      title: 'Zero SR/S Electric',
      price: 21900,
      location: 'Shiashi, Ghana',
      image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87',
      seller: 'Sarah C.',
      rating: 4.8,
      specs: 'Electric • 800mi'
    },
    {
      id: '3',
      title: 'Harley Street Bob',
      price: 16500,
      location: 'Adenta, Ghana',
      image: 'https://images.unsplash.com/photo-1558980664-1a516a29e86a',
      seller: 'Mike R.',
      rating: 4.7,
      specs: '1,500cc • 4,500mi'
    },
    {
      id: '4',
      title: 'BMW R 1250 GS',
      price: 18900,
      location: 'Kumasi, Ghana',
      image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333',
      seller: 'David W.',
      rating: 4.9,
      specs: 'Adventure • 3,200mi'
    },
  ];

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 1500);
  }, []);

  const handleServicePress = useCallback((serviceId) => {
    // Navigation logic
    console.log('Service pressed:', serviceId);
  }, []);

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      // If can't go back, navigate to home or previous screen
      router.push('/(tabs)/home');
    }
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        {/* Back Button - Conditionally shown */}
        {showBackButton && (
          <TouchableOpacity 
            style={styles.backButton}
            onPress={handleBackPress}
          >
            <ArrowLeft color={UBER_DARK} size={24} />
          </TouchableOpacity>
        )}
        
        <View style={showBackButton ? styles.headerContentWithBack : styles.headerContent}>
          <Text style={styles.appName}>BikersLife</Text>
          <TouchableOpacity style={styles.locationRow}>
            <MapPin color={UBER_PRIMARY} size={18} />
            <Text style={styles.locationText}>, Ghana</Text>
            <ChevronDown color={UBER_MUTED} size={18} />
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.headerIcons}>
        <TouchableOpacity 
          style={styles.iconButton}
          onPress={() => router.push('/notifications')}
        >
          <Bell color={UBER_DARK} size={22} />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.profileButton}
          onPress={() => router.push('/profile')}
        >
          <CircleUser color={UBER_WHITE} size={20} />
        </TouchableOpacity>
      </View>
    </View>
  );

  // Alternatively, you can add a simple back button without condition:
  const renderHeaderWithBack = () => (
    <View style={styles.header}>
      <View style={styles.headerLeft}>
        {/* Always show back button */}
        <TouchableOpacity 
          style={styles.backButton}
          onPress={handleBackPress}
        >
          <ArrowLeft color={UBER_DARK} size={24} />
        </TouchableOpacity>
        
        <View style={styles.headerContentWithBack}>
          <Text style={styles.appName}>BikersLife</Text>
          <TouchableOpacity style={styles.locationRow}>
            <MapPin color={UBER_PRIMARY} size={18} />
            <Text style={styles.locationText}>Tema, Ghana</Text>
            <ChevronDown color={UBER_MUTED} size={18} />
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.headerIcons}>
        <TouchableOpacity 
          style={styles.iconButton}
          onPress={() => router.push('/notifications')}
        >
          <Bell color={UBER_DARK} size={22} />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.profileButton}
          onPress={() => router.push('/profile')}
        >
          <CircleUser color={UBER_WHITE} size={20} />
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderSearch = () => (
    <View style={styles.searchContainer}>
      <View style={styles.searchInputContainer}>
        <Search size={20} color={UBER_MUTED} style={styles.searchIcon} />
        <TextInput
          placeholder="Search bikes, sellers, or parts..."
          placeholderTextColor={UBER_MUTED}
          style={styles.searchInput}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>
      
      <TouchableOpacity 
        style={styles.filterButton}
        onPress={() => setShowFilters(true)}
      >
        <Filter size={20} color={UBER_PRIMARY} />
      </TouchableOpacity>
    </View>
  );

  const renderCategories = () => (
    <View style={styles.section}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesScroll}
      >
        {categories.map((category) => (
          <TouchableOpacity
            key={category.name}
            style={[
              styles.categoryChip,
              selectedCategory === category.name.toLowerCase() && styles.categoryChipActive
            ]}
            onPress={() => setSelectedCategory(category.name.toLowerCase())}
          >
            <Text style={[
              styles.categoryName,
              selectedCategory === category.name.toLowerCase() && styles.categoryNameActive
            ]}>
              {category.name}
            </Text>
            <Text style={styles.categoryCount}>{category.count}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderListings = () => (
    <View style={styles.listingsContainer}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Featured Bikes</Text>
        <TouchableOpacity onPress={() => router.push('/marketplace/index')}>
          <Text style={styles.seeAll}>See all</Text>
        </TouchableOpacity>
      </View>
      
      {listings.map((listing) => (
        <TouchableOpacity
          key={listing.id}
          style={styles.listingCard}
          onPress={() => router.push(`/marketplace/${listing.id}`)}
        >
          <Image
            source={{ uri: listing.image }}
            style={styles.listingImage}
            resizeMode="cover"
          />
          
          <View style={styles.listingContent}>
            <View style={styles.listingHeader}>
              <Text style={styles.listingTitle} numberOfLines={1}>
                {listing.title}
              </Text>
              <Text style={styles.listingPrice}>${listing.price.toLocaleString()}</Text>
            </View>
            
            <Text style={styles.listingSpecs}>{listing.specs}</Text>
            
            <View style={styles.listingFooter}>
              <View style={styles.ratingContainer}>
                <Star size={14} color={UBER_WARNING} fill={UBER_WARNING} />
                <Text style={styles.ratingText}>{listing.rating}</Text>
              </View>
              
              <View style={styles.locationContainer}>
                <MapPin size={14} color={UBER_MUTED} />
                <Text style={styles.locationTextSmall}>{listing.location}</Text>
              </View>
              
              <TouchableOpacity style={styles.favoriteButton}>
                <Heart size={18} color={UBER_MUTED} />
              </TouchableOpacity>
            </View>
            
            <View style={styles.sellerContainer}>
              <Text style={styles.sellerLabel}>Seller:</Text>
              <Text style={styles.sellerName}>{listing.seller}</Text>
            </View>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  const renderStats = () => (
    <View style={styles.statsContainer}>
      <View style={styles.statItem}>
        <Text style={styles.statNumber}>1,250+</Text>
        <Text style={styles.statLabel}>Bikes listed</Text>
      </View>
      <View style={styles.statDivider} />
      <View style={styles.statItem}>
        <Text style={styles.statNumber}>98%</Text>
        <Text style={styles.statLabel}>Verified sellers</Text>
      </View>
      <View style={styles.statDivider} />
      <View style={styles.statItem}>
        <Text style={styles.statNumber}>24h</Text>
        <Text style={styles.statLabel}>Avg. response</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      {renderHeaderWithBack()} {/* Use the version with back button */}
      {renderSearch()}
      
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={UBER_PRIMARY}
          />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {renderCategories()}
        {renderListings()}
        {renderStats()}
        
        {/* Why Choose Us Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why Buy Here?</Text>
          <View style={styles.featuresGrid}>
            <View style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: `${UBER_SUCCESS}15` }]}>
                <Text style={styles.featureIconText}>✓</Text>
              </View>
              <Text style={styles.featureTitle}>Verified</Text>
              <Text style={styles.featureDesc}>All sellers verified</Text>
            </View>
            
            <View style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: `${UBER_PRIMARY}15` }]}>
                <Text style={styles.featureIconText}>🔒</Text>
              </View>
              <Text style={styles.featureTitle}>Secure</Text>
              <Text style={styles.featureDesc}>Safe payments</Text>
            </View>
            
            <View style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: `${UBER_ACCENT}15` }]}>
                <Text style={styles.featureIconText}>🚚</Text>
              </View>
              <Text style={styles.featureTitle}>Delivery</Text>
              <Text style={styles.featureDesc}>Nationwide</Text>
            </View>
            
            <View style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: `${UBER_WARNING}15` }]}>
                <Text style={styles.featureIconText}>⭐</Text>
              </View>
              <Text style={styles.featureTitle}>Rated</Text>
              <Text style={styles.featureDesc}>4.9/5 stars</Text>
            </View>
          </View>
        </View>
      </ScrollView>
      
      {/* Sell Button */}
      <TouchableOpacity 
        style={styles.sellButton}
        onPress={() => router.push('/listings/create')}
      >
        <Plus size={24} color={UBER_WHITE} />
        <Text style={styles.sellButtonText}>Sell Bike</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: UBER_WHITE,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16, // Reduced from 16
    paddingBottom: 8,
    backgroundColor: UBER_WHITE,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: UBER_SURFACE,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: UBER_BORDER,
    marginRight: 12,
  },
  headerContent: {
    flex: 1,
  },
  headerContentWithBack: {
    flex: 1,
  },
  appName: {
    fontSize: 28,
    fontWeight: '800',
    color: UBER_DARK,
    letterSpacing: -0.5,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
    gap: 6,
  },
  locationText: {
    fontSize: 15,
    color: UBER_DARK,
    fontWeight: '600',
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: UBER_SURFACE,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  profileButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: UBER_PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: `${UBER_PRIMARY}30`,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 24,
    marginBottom: 16,
    gap: 12,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: UBER_SURFACE,
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    height: 48,
    fontSize: 16,
    color: UBER_DARK,
  },
  filterButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: UBER_SURFACE,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: UBER_DARK,
    letterSpacing: -0.3,
  },
  seeAll: {
    fontSize: 15,
    color: UBER_PRIMARY,
    fontWeight: '600',
  },
  categoriesScroll: {
    gap: 8,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: UBER_SURFACE,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 8,
    borderWidth: 1,
    borderColor: UBER_BORDER,
    gap: 6,
  },
  categoryChipActive: {
    backgroundColor: UBER_PRIMARY,
    borderColor: UBER_PRIMARY,
  },
  categoryName: {
    fontSize: 15,
    fontWeight: '500',
    color: UBER_DARK,
  },
  categoryNameActive: {
    color: UBER_WHITE,
  },
  categoryCount: {
    fontSize: 13,
    color: UBER_MUTED,
  },
  listingsContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  listingCard: {
    backgroundColor: UBER_SURFACE,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: UBER_BORDER,
    overflow: 'hidden',
  },
  listingImage: {
    width: '100%',
    height: 200,
  },
  listingContent: {
    padding: 20,
  },
  listingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  listingTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: UBER_DARK,
    flex: 1,
    marginRight: 16,
  },
  listingPrice: {
    fontSize: 22,
    fontWeight: '700',
    color: UBER_PRIMARY,
  },
  listingSpecs: {
    fontSize: 14,
    color: UBER_MUTED,
    marginBottom: 12,
    fontWeight: '500',
  },
  listingFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: UBER_BORDER,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: UBER_DARK,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationTextSmall: {
    fontSize: 14,
    color: UBER_MUTED,
  },
  favoriteButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: UBER_WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  sellerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  sellerLabel: {
    fontSize: 14,
    color: UBER_MUTED,
  },
  sellerName: {
    fontSize: 14,
    fontWeight: '600',
    color: UBER_DARK,
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: UBER_SURFACE,
    marginHorizontal: 24,
    marginBottom: 24,
    borderRadius: 20,
    paddingVertical: 24,
    justifyContent: 'space-around',
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: UBER_DARK,
    marginBottom: 6,
  },
  statLabel: {
    fontSize: 12,
    color: UBER_MUTED,
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    height: '60%',
    backgroundColor: UBER_BORDER,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  featureCard: {
    width: (width - 80) / 2,
    alignItems: 'center',
  },
  featureIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  featureIconText: {
    fontSize: 24,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: UBER_DARK,
    marginBottom: 2,
  },
  featureDesc: {
    fontSize: 13,
    color: UBER_MUTED,
    textAlign: 'center',
  },
  sellButton: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
    backgroundColor: UBER_PRIMARY,
    borderRadius: 16,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    shadowColor: UBER_PRIMARY,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 10,
    borderWidth: 1,
    borderColor: `${UBER_PRIMARY}30`,
  },
  sellButtonText: {
    color: UBER_WHITE,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
});