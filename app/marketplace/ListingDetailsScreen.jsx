import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
    ArrowLeft,
    Calendar,
    Check,
    ChevronRight,
    Heart,
    MapPin,
    MessageCircle,
    Phone,
    Shield,
    Star
} from 'lucide-react-native';
import { useRef, useState } from 'react';
import {
    Animated,
    Dimensions,
    FlatList,
    Image,
    Platform,
    ScrollView,
    Share,
    StyleSheet,
    TouchableOpacity,
    View
} from 'react-native';
import { Text } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const UBER_PRIMARY = '#0A84FF';
const UBER_DARK = '#111827';
const UBER_WHITE = '#FFFFFF';
const UBER_SURFACE = '#F9FAFB';
const UBER_BORDER = '#E5E7EB';
const UBER_MUTED = '#6B7280';
const UBER_SUCCESS = '#10B981';
const UBER_WARNING = '#F59E0B';
const UBER_DANGER = '#EF4444';
const UBER_ACCENT = '#8B5CF6';

const IMAGES = [
  'https://images.unsplash.com/photo-1558981403-c5f9899a28bc',
  'https://images.unsplash.com/photo-1558980664-2506fca6bfc2',
  'https://images.unsplash.com/photo-1558980664-3a031df7c9df',
  'https://images.unsplash.com/photo-1558980664-2cd6638d7e24',
];

const SPECIFICATIONS = [
  { label: 'Make', value: 'Yamaha' },
  { label: 'Model', value: 'YZF-R1' },
  { label: 'Year', value: '2024' },
  { label: 'Mileage', value: '1,200 mi' },
  { label: 'Engine', value: '998cc' },
  { label: 'Power', value: '200 HP' },
  { label: 'Torque', value: '83 lb-ft' },
  { label: 'Fuel', value: 'Premium' },
  { label: 'Transmission', value: '6-speed' },
  { label: 'Color', value: 'Racing Blue' },
  { label: 'VIN', value: '1HGEJ825*WL123456' },
  { label: 'Title', value: 'Clean' },
];

const FEATURES = [
  'Quick Shifter',
  'Cruise Control',
  'LED Lighting',
  'Traction Control',
  'Riding Modes',
  'ABS',
  'Heated Grips',
  'Navigation',
  'Keyless Ignition',
  'Mobile Connectivity'
];

const REVIEWS = [
  {
    id: '1',
    user: 'Mike C.',
    rating: 5,
    date: '2 days ago',
    comment: 'Very responsive seller! Answered all my questions quickly and provided extra photos.',
  },
  {
    id: '2',
    user: 'Sarah L.',
    rating: 4,
    date: '1 week ago',
    comment: 'Bike looks exactly as described. Clean history and well maintained.',
  },
  {
    id: '3',
    user: 'David W.',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Professional and honest seller. Would definitely recommend!',
  },
];

const SIMILAR_LISTINGS = [
  {
    id: '2',
    title: 'Ducati Panigale V4',
    price: 24500,
    image: 'https://images.unsplash.com/photo-1558980664-2506fca6bfc2',
    location: 'Mountain View',
    specs: '1103cc • 214HP',
  },
  {
    id: '3',
    title: 'BMW S 1000 RR',
    price: 18900,
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87',
    location: 'San Jose',
    specs: '999cc • 205HP',
  },
  {
    id: '4',
    title: 'Kawasaki Ninja H2',
    price: 32900,
    image: 'https://images.unsplash.com/photo-1580274455191-1c62238fa333',
    location: 'Oakland',
    specs: '998cc • 231HP',
  },
];

export default function ListingDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const scrollX = useRef(new Animated.Value(0)).current;
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('details');

  const listing = {
    id: params.id || '1',
    title: 'Yamaha R1 2024 - Limited Edition',
    price: 18900,
    originalPrice: 21500,
    location: 'San Francisco, CA',
    seller: {
      name: 'Alex M.',
      rating: 4.9,
      reviews: 47,
      memberSince: '2021',
      verified: true,
      responseTime: '2 hours',
    },
    description: 'Immaculate condition 2024 Yamaha R1 with only 1,200 miles. Always garage kept, never tracked. Full service records available. Includes original accessories and warranty transfer. Reason for selling: moving overseas.',
    postedDate: 'Posted 3 days ago',
    views: 1420,
    saves: 85,
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out this ${listing.title} for $${listing.price.toLocaleString()} on BikersLife!`,
        url: 'https://bikerslife.app',
        title: listing.title,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const renderImageSlider = () => (
    <View style={styles.imageContainer}>
      <FlatList
        data={IMAGES}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        onMomentumScrollEnd={(event) => {
          const index = Math.floor(event.nativeEvent.contentOffset.x / width);
          setSelectedImageIndex(index);
        }}
        renderItem={({ item }) => (
          <Image source={{ uri: item }} style={styles.listingImage} />
        )}
      />
      
      {/* Back Button */}
      <TouchableOpacity 
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <ArrowLeft size={24} color={UBER_WHITE} />
      </TouchableOpacity>
      
      {/* Favorite Button */}
      <TouchableOpacity 
        style={styles.favoriteButton}
        onPress={() => setIsFavorite(!isFavorite)}
      >
        <Heart 
          size={24} 
          color={isFavorite ? UBER_DANGER : UBER_WHITE}
          fill={isFavorite ? UBER_DANGER : 'transparent'}
        />
      </TouchableOpacity>
      
      {/* Share Button */}
      <TouchableOpacity 
        style={styles.shareButton}
        onPress={handleShare}
      >
        <Text style={styles.shareIcon}>↗️</Text>
      </TouchableOpacity>
      
      {/* Image Indicators */}
      <View style={styles.imageIndicators}>
        {IMAGES.map((_, index) => (
          <View
            key={index}
            style={[
              styles.imageIndicator,
              selectedImageIndex === index && styles.imageIndicatorActive,
            ]}
          />
        ))}
      </View>
      
      {/* Price Tag */}
      <LinearGradient
        colors={['rgba(10, 132, 255, 0.95)', 'rgba(10, 132, 255, 0.8)']}
        style={styles.priceTag}
      >
        <Text style={styles.priceText}>${listing.price.toLocaleString()}</Text>
        <Text style={styles.originalPrice}>${listing.originalPrice.toLocaleString()}</Text>
        <View style={styles.discountBadge}>
          <Text style={styles.discountText}>12% OFF</Text>
        </View>
      </LinearGradient>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.headerContent}>
      <Text style={styles.title}>{listing.title}</Text>
      
      <View style={styles.locationRow}>
        <MapPin size={18} color={UBER_MUTED} />
        <Text style={styles.location}>{listing.location}</Text>
      </View>
      
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <EyeIcon />
          <Text style={styles.statText}>{listing.views} views</Text>
        </View>
        <View style={styles.statItem}>
          <Heart size={16} color={UBER_MUTED} />
          <Text style={styles.statText}>{listing.saves} saves</Text>
        </View>
        <View style={styles.statItem}>
          <Calendar size={16} color={UBER_MUTED} />
          <Text style={styles.statText}>{listing.postedDate}</Text>
        </View>
      </View>
    </View>
  );

  const renderSellerInfo = () => (
    <TouchableOpacity 
      style={styles.sellerCard}
      onPress={() => router.push(`/seller/${listing.seller.name}`)}
    >
      <View style={styles.sellerHeader}>
        <View style={styles.sellerAvatar}>
          <Text style={styles.sellerInitial}>{listing.seller.name.charAt(0)}</Text>
        </View>
        
        <View style={styles.sellerInfo}>
          <View style={styles.sellerNameRow}>
            <Text style={styles.sellerName}>{listing.seller.name}</Text>
            {listing.seller.verified && (
              <View style={styles.verifiedBadge}>
                <Shield size={14} color={UBER_WHITE} />
              </View>
            )}
          </View>
          
          <View style={styles.ratingRow}>
            <Star size={16} color={UBER_WARNING} fill={UBER_WARNING} />
            <Text style={styles.ratingText}>{listing.seller.rating}</Text>
            <Text style={styles.reviewCount}>({listing.seller.reviews} reviews)</Text>
          </View>
          
          <Text style={styles.memberSince}>Member since {listing.seller.memberSince}</Text>
        </View>
      </View>
      
      <View style={styles.sellerStats}>
        <View style={styles.sellerStat}>
          <Text style={styles.sellerStatNumber}>98%</Text>
          <Text style={styles.sellerStatLabel}>Response rate</Text>
        </View>
        <View style={styles.sellerStat}>
          <Text style={styles.sellerStatNumber}>{listing.seller.responseTime}</Text>
          <Text style={styles.sellerStatLabel}>Avg. response</Text>
        </View>
        <View style={styles.sellerStat}>
          <Text style={styles.sellerStatNumber}>47</Text>
          <Text style={styles.sellerStatLabel}>Listings</Text>
        </View>
      </View>
      
      <View style={styles.sellerActions}>
        <TouchableOpacity style={styles.messageButton}>
          <MessageCircle size={20} color={UBER_PRIMARY} />
          <Text style={styles.messageButtonText}>Message</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.callButton}>
          <Phone size={20} color={UBER_WHITE} />
          <Text style={styles.callButtonText}>Call</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderTabs = () => (
    <View style={styles.tabsContainer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabsContent}>
        {['details', 'specs', 'features', 'reviews'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.tabActive]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'details':
        return (
          <View style={styles.tabContent}>
            <Text style={styles.description}>{listing.description}</Text>
            
            <View style={styles.highlights}>
              <Text style={styles.sectionTitle}>Highlights</Text>
              {[
                'Garage kept since new',
                'Never tracked or raced',
                'Full service history',
                'All original accessories included',
                'Warranty transferable',
                'Clean California title',
                'No accidents or damage',
                'Recent brake service'
              ].map((highlight, index) => (
                <View key={index} style={styles.highlightItem}>
                  <Check size={18} color={UBER_SUCCESS} />
                  <Text style={styles.highlightText}>{highlight}</Text>
                </View>
              ))}
            </View>
          </View>
        );
      
      case 'specs':
        return (
          <View style={styles.tabContent}>
            <View style={styles.specsGrid}>
              {SPECIFICATIONS.map((spec, index) => (
                <View key={index} style={styles.specItem}>
                  <Text style={styles.specLabel}>{spec.label}</Text>
                  <Text style={styles.specValue}>{spec.value}</Text>
                </View>
              ))}
            </View>
          </View>
        );
      
      case 'features':
        return (
          <View style={styles.tabContent}>
            <View style={styles.featuresGrid}>
              {FEATURES.map((feature, index) => (
                <View key={index} style={styles.featureItem}>
                  <View style={styles.featureIcon}>
                    <Text style={styles.featureIconText}>✓</Text>
                  </View>
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>
          </View>
        );
      
      case 'reviews':
        return (
          <View style={styles.tabContent}>
            <View style={styles.reviewsHeader}>
              <View>
                <Text style={styles.ratingLarge}>4.8</Text>
                <Text style={styles.ratingSubtitle}>out of 5</Text>
              </View>
              <View style={styles.ratingBars}>
                {[5, 4, 3, 2, 1].map((stars) => (
                  <View key={stars} style={styles.ratingBarRow}>
                    <Text style={styles.ratingStars}>{stars}★</Text>
                    <View style={styles.ratingBarContainer}>
                      <View style={[styles.ratingBar, { width: `${stars * 20}%` }]} />
                    </View>
                  </View>
                ))}
              </View>
            </View>
            
            {REVIEWS.map((review) => (
              <View key={review.id} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <View style={styles.reviewerAvatar}>
                    <Text style={styles.reviewerInitial}>{review.user.charAt(0)}</Text>
                  </View>
                  <View style={styles.reviewerInfo}>
                    <Text style={styles.reviewerName}>{review.user}</Text>
                    <View style={styles.reviewRating}>
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          color={i < review.rating ? UBER_WARNING : UBER_BORDER}
                          fill={i < review.rating ? UBER_WARNING : 'transparent'}
                        />
                      ))}
                    </View>
                  </View>
                  <Text style={styles.reviewDate}>{review.date}</Text>
                </View>
                <Text style={styles.reviewComment}>{review.comment}</Text>
              </View>
            ))}
          </View>
        );
    }
  };

  const renderSimilarListings = () => (
    <View style={styles.similarSection}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Similar Listings</Text>
        <TouchableOpacity style={styles.seeAllButton}>
          <Text style={styles.seeAllText}>See all</Text>
          <ChevronRight size={16} color={UBER_PRIMARY} />
        </TouchableOpacity>
      </View>
      
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.similarList}>
        {SIMILAR_LISTINGS.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.similarCard}
            onPress={() => router.push(`/listing/${item.id}`)}
          >
            <Image source={{ uri: item.image }} style={styles.similarImage} />
            <View style={styles.similarContent}>
              <Text style={styles.similarTitle} numberOfLines={1}>{item.title}</Text>
              <Text style={styles.similarPrice}>${item.price.toLocaleString()}</Text>
              <Text style={styles.similarSpecs}>{item.specs}</Text>
              <View style={styles.similarLocation}>
                <MapPin size={12} color={UBER_MUTED} />
                <Text style={styles.similarLocationText}>{item.location}</Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      
      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {renderImageSlider()}
        
        <View style={styles.content}>
          {renderHeader()}
          {renderSellerInfo()}
          {renderTabs()}
          {renderTabContent()}
          {renderSimilarListings()}
          
          {/* Safety Tips */}
          <View style={styles.safetyTips}>
            <Shield size={24} color={UBER_PRIMARY} />
            <Text style={styles.safetyTitle}>Safety Tips</Text>
            <Text style={styles.safetyText}>
              • Meet in public places{'\n'}
              • Verify documents before payment{'\n'}
              • Use secure payment methods{'\n'}
              • Trust your instincts
            </Text>
          </View>
        </View>
      </ScrollView>
      
      {/* Action Buttons */}
      <LinearGradient
        colors={['rgba(255,255,255,0.9)', 'rgba(255,255,255,0.95)']}
        style={styles.actionBar}
      >
        <TouchableOpacity style={styles.offerButton}>
          <Text style={styles.offerButtonText}>Make Offer</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyButtonText}>Buy Now</Text>
        </TouchableOpacity>
      </LinearGradient>
    </SafeAreaView>
  );
}

const EyeIcon = () => (
  <Text style={{ fontSize: 16 }}>👁️</Text>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: UBER_WHITE,
  },
  scrollView: {
    flex: 1,
  },
  imageContainer: {
    height: width * 0.75,
    position: 'relative',
  },
  listingImage: {
    width,
    height: width * 0.75,
  },
  backButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 30,
    left: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  favoriteButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 30,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  shareButton: {
    position: 'absolute',
    top: Platform.OS === 'ios' ? 50 : 30,
    right: 72,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 10,
  },
  shareIcon: {
    fontSize: 20,
    color: UBER_WHITE,
  },
  imageIndicators: {
    flexDirection: 'row',
    position: 'absolute',
    bottom: 20,
    alignSelf: 'center',
    gap: 6,
  },
  imageIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.5)',
  },
  imageIndicatorActive: {
    backgroundColor: UBER_WHITE,
    width: 24,
  },
  priceTag: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  priceText: {
    color: UBER_WHITE,
    fontSize: 24,
    fontWeight: '800',
  },
  originalPrice: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 16,
    textDecorationLine: 'line-through',
    fontWeight: '600',
  },
  discountBadge: {
    backgroundColor: UBER_SUCCESS,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 4,
  },
  discountText: {
    color: UBER_WHITE,
    fontSize: 11,
    fontWeight: '800',
  },
  content: {
    padding: 24,
    paddingBottom: 100,
  },
  headerContent: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: UBER_DARK,
    lineHeight: 34,
    marginBottom: 8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 16,
  },
  location: {
    fontSize: 16,
    color: UBER_MUTED,
    fontWeight: '500',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: 14,
    color: UBER_MUTED,
  },
  sellerCard: {
    backgroundColor: UBER_SURFACE,
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  sellerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  sellerAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: UBER_PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  sellerInitial: {
    color: UBER_WHITE,
    fontSize: 24,
    fontWeight: '700',
  },
  sellerInfo: {
    flex: 1,
  },
  sellerNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  sellerName: {
    fontSize: 18,
    fontWeight: '700',
    color: UBER_DARK,
  },
  verifiedBadge: {
    backgroundColor: UBER_SUCCESS,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: UBER_DARK,
  },
  reviewCount: {
    fontSize: 14,
    color: UBER_MUTED,
  },
  memberSince: {
    fontSize: 13,
    color: UBER_MUTED,
  },
  sellerStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: UBER_BORDER,
    marginBottom: 20,
  },
  sellerStat: {
    alignItems: 'center',
  },
  sellerStatNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: UBER_DARK,
    marginBottom: 2,
  },
  sellerStatLabel: {
    fontSize: 12,
    color: UBER_MUTED,
  },
  sellerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  messageButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: UBER_WHITE,
    borderWidth: 2,
    borderColor: UBER_PRIMARY,
  },
  messageButtonText: {
    color: UBER_PRIMARY,
    fontSize: 16,
    fontWeight: '600',
  },
  callButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: UBER_PRIMARY,
  },
  callButtonText: {
    color: UBER_WHITE,
    fontSize: 16,
    fontWeight: '600',
  },
  tabsContainer: {
    marginBottom: 24,
  },
  tabsContent: {
    gap: 12,
  },
  tab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: UBER_SURFACE,
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  tabActive: {
    backgroundColor: UBER_PRIMARY,
    borderColor: UBER_PRIMARY,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
    color: UBER_MUTED,
  },
  tabTextActive: {
    color: UBER_WHITE,
  },
  tabContent: {
    marginBottom: 32,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: UBER_DARK,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: UBER_DARK,
    marginBottom: 16,
  },
  highlights: {
    gap: 12,
  },
  highlightItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  highlightText: {
    fontSize: 15,
    color: UBER_DARK,
    flex: 1,
  },
  specsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  specItem: {
    width: (width - 72) / 2,
    backgroundColor: UBER_WHITE,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  specLabel: {
    fontSize: 13,
    color: UBER_MUTED,
    marginBottom: 4,
  },
  specValue: {
    fontSize: 16,
    fontWeight: '600',
    color: UBER_DARK,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  featureItem: {
    width: (width - 72) / 2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    backgroundColor: UBER_WHITE,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  featureIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: `${UBER_SUCCESS}15`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featureIconText: {
    fontSize: 16,
    color: UBER_SUCCESS,
  },
  featureText: {
    fontSize: 14,
    color: UBER_DARK,
    flex: 1,
  },
  reviewsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 32,
    marginBottom: 24,
  },
  ratingLarge: {
    fontSize: 48,
    fontWeight: '800',
    color: UBER_DARK,
  },
  ratingSubtitle: {
    fontSize: 14,
    color: UBER_MUTED,
  },
  ratingBars: {
    flex: 1,
    gap: 4,
  },
  ratingBarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  ratingStars: {
    fontSize: 12,
    color: UBER_MUTED,
    width: 24,
  },
  ratingBarContainer: {
    flex: 1,
    height: 8,
    backgroundColor: UBER_BORDER,
    borderRadius: 4,
    overflow: 'hidden',
  },
  ratingBar: {
    height: '100%',
    backgroundColor: UBER_WARNING,
  },
  reviewCard: {
    backgroundColor: UBER_WHITE,
    padding: 20,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  reviewerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: UBER_PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  reviewerInitial: {
    color: UBER_WHITE,
    fontSize: 16,
    fontWeight: '600',
  },
  reviewerInfo: {
    flex: 1,
  },
  reviewerName: {
    fontSize: 16,
    fontWeight: '600',
    color: UBER_DARK,
    marginBottom: 2,
  },
  reviewRating: {
    flexDirection: 'row',
    gap: 1,
  },
  reviewDate: {
    fontSize: 13,
    color: UBER_MUTED,
  },
  reviewComment: {
    fontSize: 15,
    lineHeight: 22,
    color: UBER_DARK,
  },
  similarSection: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  seeAllText: {
    fontSize: 15,
    color: UBER_PRIMARY,
    fontWeight: '600',
  },
  similarList: {
    gap: 16,
  },
  similarCard: {
    width: width * 0.65,
    backgroundColor: UBER_WHITE,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  similarImage: {
    width: '100%',
    height: 120,
  },
  similarContent: {
    padding: 16,
  },
  similarTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: UBER_DARK,
    marginBottom: 4,
  },
  similarPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: UBER_PRIMARY,
    marginBottom: 4,
  },
  similarSpecs: {
    fontSize: 13,
    color: UBER_MUTED,
    marginBottom: 8,
  },
  similarLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  similarLocationText: {
    fontSize: 13,
    color: UBER_MUTED,
  },
  safetyTips: {
    backgroundColor: `${UBER_PRIMARY}10`,
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: `${UBER_PRIMARY}20`,
    gap: 12,
  },
  safetyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: UBER_DARK,
  },
  safetyText: {
    fontSize: 14,
    lineHeight: 20,
    color: UBER_MUTED,
  },
  actionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 24,
    paddingVertical: 16,
    paddingBottom: Platform.OS === 'ios' ? 34 : 16,
    flexDirection: 'row',
    gap: 12,
    borderTopWidth: 1,
    borderColor: UBER_BORDER,
  },
  offerButton: {
    flex: 1,
    paddingVertical: 18,
    borderRadius: 12,
    backgroundColor: UBER_WHITE,
    borderWidth: 2,
    borderColor: UBER_PRIMARY,
    alignItems: 'center',
  },
  offerButtonText: {
    color: UBER_PRIMARY,
    fontSize: 16,
    fontWeight: '700',
  },
  buyButton: {
    flex: 1,
    paddingVertical: 18,
    borderRadius: 12,
    backgroundColor: UBER_PRIMARY,
    alignItems: 'center',
  },
  buyButtonText: {
    color: UBER_WHITE,
    fontSize: 16,
    fontWeight: '700',
  },
});