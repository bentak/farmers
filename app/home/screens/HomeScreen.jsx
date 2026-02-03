import { useRouter } from 'expo-router'; // Add this import
import { StatusBar } from 'expo-status-bar';
import {
    Bell,
    Bike,
    ChevronDown,
    CircleUser,
    CreditCard,
    Heart,
    MapPin,
    Plus,
    Search,
    Shield,
    Shirt,
    Star,
    Truck,
    UserCheck,
    Users,
    Wrench
} from 'lucide-react-native';
import { useState } from 'react';
import {
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import {
    Text,
    TextInput,
} from 'react-native-paper';

const { width } = Dimensions.get('window');

// Modern 2026 Uber-inspired Colors
const UBER_PRIMARY = '#0A84FF';        // Primary blue
const UBER_DARK = '#111827';           // Dark text/background
const UBER_WHITE = '#FFFFFF';          // White
const UBER_SURFACE = '#F9FAFB';        // Card surfaces
const UBER_BORDER = '#E5E7EB';         // Borders
const UBER_MUTED = '#6B7280';          // Secondary text
const UBER_SUCCESS = '#10B981';        // Success/Verified
const UBER_WARNING = '#F59E0B';        // Ratings
const UBER_ACCENT = '#8B5CF6';         // Purple accent

export default function HomeScreen() {
  const router = useRouter(); // Initialize router
  const [location] = useState('Accra');

  // Navigation handlers
  const handleViewAllFeatured = () => {
    router.push('/marketplace?sort=featured');
  };

  const handleViewAllCategories = () => {
    router.push('/marketplace/screens/index');
  };

  const handleBikeDetails = (bikeId) => {
    router.push(`/listing/details/${bikeId}`);
  };

  const handleSellSomething = () => {
    router.push('/listings/create');
  };

  // Main sections with navigation
  const quickActions = [
    { 
      title: 'Bikes', 
      icon: Bike, 
      subtitle: 'New & used bikes', 
      color: UBER_PRIMARY,
      onPress: () => router.push('/marketplace?category=bikes')
    },
    { 
      title: 'Apparel', 
      icon: Shirt, 
      subtitle: 'Riding wear', 
      color: UBER_ACCENT,
      onPress: () => router.push('/marketplace?category=apparel')
    },
    { 
      title: 'Gear', 
      icon: Shield, 
      subtitle: 'Helmets & protection', 
      color: UBER_SUCCESS,
      onPress: () => router.push('/marketplace?category=gear')
    },
    { 
      title: 'Parts', 
      icon: Wrench, 
      subtitle: 'Bike parts', 
      color: UBER_WARNING,
      onPress: () => router.push('/marketplace?category=parts')
    },
  ];

  const categories = [
    { 
      name: 'Sport', 
      count: '248', 
      icon: '🏍️',
      onPress: () => router.push('/marketplace?category=sport')
    },
    { 
      name: 'Cruiser', 
      count: '156', 
      icon: '🛵',
      onPress: () => router.push('/marketplace?category=cruiser')
    },
    { 
      name: 'Electric', 
      count: '312', 
      icon: '⚡',
      onPress: () => router.push('/marketplace?category=electric')
    },
    { 
      name: 'Adventure', 
      count: '89', 
      icon: '🗺️',
      onPress: () => router.push('/marketplace?category=adventure')
    },
    { 
      name: 'Classic', 
      count: '74', 
      icon: '🎩',
      onPress: () => router.push('/marketplace?category=classic')
    },
  ];

  const featuredBikes = [
    {
      id: '1',
      title: 'Yamaha R1 2024',
      price: '18,500',
      location: 'Tema, Ghana',
      image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc',
      seller: 'Alex M.',
      rating: 4.9,
      specs: '200HP • 1,200mi'
    },
    {
      id: '2',
      title: 'Zero SR/S Electric',
      price: '21,900',
      location: 'Tema, Ghana',
      image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87',
      seller: 'Sarah C.',
      rating: 4.8,
      specs: 'Electric • 800mi'
    },
       {
      id: '3',
      title: 'Harley Street Bob',
      price: '16,500',
      location: 'Accra, Ghana',
      image: 'https://images.unsplash.com/photo-1558980664-1a516a29e86a',
      seller: 'Mike R.',
      rating: 4.7,
      specs: '1,500cc • 4,500mi'
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Modern Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.appName}>BikersLife</Text>
          <TouchableOpacity style={styles.locationRow}>
            <MapPin color={UBER_PRIMARY} size={18} />
            <Text style={styles.locationText}>{location}</Text>
            <ChevronDown color={UBER_MUTED} size={18} />
          </TouchableOpacity>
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

      {/* Modern Search - Navigate to marketplace */}
      <TouchableOpacity 
        style={styles.searchContainer}
        onPress={() => router.push('/marketplace')}
        activeOpacity={0.7}
      >
        <TextInput
          placeholder="Search bikes, sellers, or parts..."
          placeholderTextColor={UBER_MUTED}
          mode="outlined"
          left={<TextInput.Icon icon={() => <Search color={UBER_MUTED} size={20} />} />}
          style={styles.search}
          outlineColor={UBER_BORDER}
          activeOutlineColor={UBER_PRIMARY}
          theme={{
            colors: {
              primary: UBER_PRIMARY,
              text: UBER_DARK,
              placeholder: UBER_MUTED,
              background: UBER_WHITE,
            }
          }}
          editable={false} // Makes it non-editable, acts as a button
          pointerEvents="none" // Prevents text input interaction
        />
      </TouchableOpacity>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Quick Actions - Modern Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Ride Essentials</Text>
          
          <View style={styles.actionsGrid}>
            {quickActions.map(({ title, icon: Icon, subtitle, color, onPress }) => (
              <TouchableOpacity 
                key={title} 
                style={styles.actionCard}
                onPress={onPress}
                activeOpacity={0.8}
              >
                <View style={[styles.actionIcon, { backgroundColor: `${color}15` }]}>
                  <Icon color={color} size={24} />
                </View>
                <Text style={styles.actionTitle}>{title}</Text>
                <Text style={styles.actionSubtitle}>{subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Categories - Modern Chips */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Browse Categories</Text>
            <TouchableOpacity onPress={handleViewAllCategories}>
              <Text style={styles.seeAll}>View all</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesScroll}
          >
            {categories.map(({ name, count, icon, onPress }) => (
              <TouchableOpacity 
                key={name} 
                style={styles.categoryCard}
                onPress={onPress}
                activeOpacity={0.8}
              >
                <Text style={styles.categoryIcon}>{icon}</Text>
                <View>
                  <Text style={styles.categoryName}>{name}</Text>
                  <Text style={styles.categoryCount}>{count} listings</Text>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Featured Bikes - Modern Cards */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>Featured Bikes</Text>
              <Text style={styles.sectionSubtitle}>Top picks this week</Text>
            </View>
            <TouchableOpacity onPress={handleViewAllFeatured}>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.bikesScroll}
          >
            {featuredBikes.map((bike) => (
              <TouchableOpacity 
                key={bike.id} 
                style={styles.bikeCard}
                onPress={() => handleBikeDetails(bike.id)}
                activeOpacity={0.9}
              >
                <View style={styles.bikeImageContainer}>
                  <Image
                    source={{ uri: bike.image }}
                    style={styles.bikeImage}
                    resizeMode="cover"
                  />
                  <View style={styles.bikeOverlay}>
                    <View style={styles.ratingBadge}>
                      <Star size={12} color={UBER_WHITE} fill={UBER_WHITE} />
                      <Text style={styles.ratingText}>{bike.rating}</Text>
                    </View>
                    <TouchableOpacity 
                      style={styles.favoriteButton}
                      onPress={(e) => {
                        e.stopPropagation(); // Prevent card navigation
                        console.log('Favorite:', bike.id);
                      }}
                    >
                      <Heart size={18} color={UBER_WHITE} />
                    </TouchableOpacity>
                  </View>
                </View>
                
                <View style={styles.bikeContent}>
                  <Text style={styles.bikeTitle} numberOfLines={1}>
                    {bike.title}
                  </Text>
                  
                  <Text style={styles.bikeSpecs}>{bike.specs}</Text>
                  
                  <View style={styles.bikeFooter}>
                    <View style={styles.locationBadge}>
                      <MapPin size={14} color={UBER_MUTED} />
                      <Text style={styles.locationBadgeText}>{bike.location}</Text>
                    </View>
                    <Text style={styles.sellerText}>by {bike.seller}</Text>
                  </View>
                  
                  <View style={styles.priceContainer}>
                    <Text style={styles.bikePrice}>${bike.price}</Text>
                    <TouchableOpacity 
                      style={styles.viewButton}
                      onPress={(e) => {
                        e.stopPropagation(); // Prevent card navigation
                        handleBikeDetails(bike.id);
                      }}
                    >
                      <Text style={styles.viewButtonText}>View</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Stats - Modern Design */}
        <View style={styles.statsContainer}>
          <TouchableOpacity 
            style={styles.statCard}
            onPress={() => router.push('/marketplace?filter=all')}
            activeOpacity={0.7}
          >
            <View style={styles.statIcon}>
              <Bike size={24} color={UBER_PRIMARY} />
            </View>
            <View>
              <Text style={styles.statNumber}>1,250+</Text>
              <Text style={styles.statLabel}>Bikes listed</Text>
            </View>
          </TouchableOpacity>
          
          <View style={styles.statDivider} />
          
          <TouchableOpacity 
            style={styles.statCard}
            onPress={() => router.push('/marketplace?filter=verified')}
            activeOpacity={0.7}
          >
            <View style={styles.statIcon}>
              <UserCheck size={24} color={UBER_SUCCESS} />
            </View>
            <View>
              <Text style={styles.statNumber}>320+</Text>
              <Text style={styles.statLabel}>Verified sellers</Text>
            </View>
          </TouchableOpacity>
          
          <View style={styles.statDivider} />
          
          <TouchableOpacity 
            style={styles.statCard}
            onPress={() => router.push('/reviews')}
            activeOpacity={0.7}
          >
            <View style={styles.statIcon}>
              <Users size={24} color={UBER_ACCENT} />
            </View>
            <View>
              <Text style={styles.statNumber}>98%</Text>
              <Text style={styles.statLabel}>Happy riders</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Why Choose Us - Modern Grid */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Why BikersLife?</Text>
          
          <View style={styles.featuresGrid}>
            <TouchableOpacity 
              style={styles.featureCard}
              onPress={() => router.push('/verification')}
              activeOpacity={0.8}
            >
              <View style={styles.featureIcon}>
                <Shield size={24} color={UBER_SUCCESS} />
              </View>
              <Text style={styles.featureTitle}>Verified Sellers</Text>
              <Text style={styles.featureDesc}>All sellers ID verified</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.featureCard}
              onPress={() => router.push('/payments')}
              activeOpacity={0.8}
            >
              <View style={styles.featureIcon}>
                <CreditCard size={24} color={UBER_PRIMARY} />
              </View>
              <Text style={styles.featureTitle}>Secure Payments</Text>
              <Text style={styles.featureDesc}>Escrow protection</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.featureCard}
              onPress={() => router.push('/delivery')}
              activeOpacity={0.8}
            >
              <View style={styles.featureIcon}>
                <Truck size={24} color={UBER_WARNING} />
              </View>
              <Text style={styles.featureTitle}>Nationwide Delivery</Text>
              <Text style={styles.featureDesc}>Doorstep service</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.featureCard}
              onPress={() => router.push('/community')}
              activeOpacity={0.8}
            >
              <View style={styles.featureIcon}>
                <Users size={24} color={UBER_ACCENT} />
              </View>
              <Text style={styles.featureTitle}>Community</Text>
              <Text style={styles.featureDesc}>Join local rides</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Modern Floating Button */}
      <TouchableOpacity 
        style={styles.floatingButton}
        onPress={handleSellSomething}
        activeOpacity={0.9}
      >
        <Plus size={24} color={UBER_WHITE} />
        <Text style={styles.floatingButtonText}>Start Selling</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: UBER_WHITE,
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  appName: {
    fontSize: 32,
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
  // Search
  searchContainer: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  search: {
    backgroundColor: UBER_WHITE,
    borderRadius: 16,
    height: 52,
    fontSize: 16,
    borderWidth: 1.5,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  // Sections
  section: {
    marginBottom: 32,
    paddingHorizontal: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: UBER_DARK,
    letterSpacing: -0.3,
  },
  sectionSubtitle: {
    fontSize: 15,
    color: UBER_MUTED,
    marginTop: 4,
  },
  seeAll: {
    fontSize: 15,
    color: UBER_PRIMARY,
    fontWeight: '600',
  },
  // Quick Actions
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  actionCard: {
    width: (width - 80) / 2,
    backgroundColor: UBER_SURFACE,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  actionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: UBER_DARK,
    marginBottom: 4,
  },
  actionSubtitle: {
    fontSize: 13,
    color: UBER_MUTED,
    textAlign: 'center',
  },
  // Categories
  categoriesScroll: {
    gap: 12,
  },
  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: UBER_SURFACE,
    borderRadius: 16,
    padding: 16,
    marginRight: 12,
    borderWidth: 1,
    borderColor: UBER_BORDER,
    minWidth: 160,
    gap: 12,
  },
  categoryIcon: {
    fontSize: 24,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: UBER_DARK,
  },
  categoryCount: {
    fontSize: 13,
    color: UBER_MUTED,
    marginTop: 2,
  },
  // Featured Bikes
  bikesScroll: {
    gap: 20,
  },
  bikeCard: {
    width: width * 0.78,
    backgroundColor: UBER_WHITE,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: UBER_BORDER,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
  },
  bikeImageContainer: {
    position: 'relative',
  },
  bikeImage: {
    width: '100%',
    height: 200,
  },
  bikeOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
  },
  ratingBadge: {
    backgroundColor: 'rgba(0,0,0,0.7)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
    gap: 4,
    backdropFilter: 'blur(10px)',
  },
  ratingText: {
    fontSize: 13,
    color: UBER_WHITE,
    fontWeight: '600',
  },
  favoriteButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(10px)',
  },
  bikeContent: {
    padding: 20,
  },
  bikeTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: UBER_DARK,
    marginBottom: 8,
  },
  bikeSpecs: {
    fontSize: 14,
    color: UBER_MUTED,
    marginBottom: 12,
    fontWeight: '500',
  },
  bikeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: UBER_BORDER,
  },
  locationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationBadgeText: {
    fontSize: 14,
    color: UBER_MUTED,
  },
  sellerText: {
    fontSize: 14,
    color: UBER_MUTED,
    fontWeight: '500',
  },
  priceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bikePrice: {
    fontSize: 28,
    fontWeight: '800',
    color: UBER_PRIMARY,
    letterSpacing: -0.5,
  },
  viewButton: {
    backgroundColor: UBER_PRIMARY,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 12,
  },
  viewButtonText: {
    color: UBER_WHITE,
    fontSize: 15,
    fontWeight: '600',
  },
  // Stats
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: UBER_SURFACE,
    marginHorizontal: 24,
    marginBottom: 32,
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: UBER_WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: UBER_DARK,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: UBER_MUTED,
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    height: '80%',
    backgroundColor: UBER_BORDER,
    marginHorizontal: 16,
  },
  // Features
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  featureCard: {
    width: (width - 80) / 2,
    backgroundColor: UBER_SURFACE,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: UBER_WHITE,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: UBER_DARK,
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 13,
    color: UBER_MUTED,
    lineHeight: 18,
  },
  // Floating Button
  floatingButton: {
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
  floatingButtonText: {
    color: UBER_WHITE,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: -0.2,
  },
});