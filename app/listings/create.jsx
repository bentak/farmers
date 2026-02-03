import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import {
  ArrowLeft,
  Camera,
  ChevronDown,
  MapPin,
  Upload,
  X
} from 'lucide-react-native';
import { useState } from 'react';
import {
  Alert,
  Dimensions,
  Image,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

// Colors
const UBER_PRIMARY = '#0A84FF';
const UBER_DARK = '#111827';
const UBER_WHITE = '#FFFFFF';
const UBER_SURFACE = '#F9FAFB';
const UBER_BORDER = '#E5E7EB';
const UBER_MUTED = '#6B7280';
const UBER_SUCCESS = '#10B981';
const UBER_DANGER = '#EF4444';

// Category options
const CATEGORIES = [
  { id: 'bike', label: 'Bike', icon: '🏍️' },
  { id: 'apparel', label: 'Apparel', icon: '👕' },
  { id: 'gear', label: 'Gear', icon: '🛡️' },
  { id: 'part', label: 'Parts & Accessories', icon: '🔧' },
];

// Condition options
const CONDITIONS = ['Brand New', 'Like New', 'Good', 'Fair', 'Poor'];

// Bike specific options
const BIKE_TYPES = ['Sport', 'Cruiser', 'Adventure', 'Dirt', 'Scooter', 'Electric', 'Vintage'];
const BIKE_BRANDS = ['Honda', 'Yamaha', 'Suzuki', 'Kawasaki', 'Harley-Davidson', 'BMW', 'Ducati', 'KTM', 'Triumph', 'Aprilia', 'Royal Enfield', 'Other'];
const ENGINE_SIZES = ['50-125cc', '126-250cc', '251-500cc', '501-750cc', '751-1000cc', '1001-1300cc', '1301+cc', 'Electric'];

// Apparel specific options
const APPAREL_TYPES = ['Helmet', 'Jacket', 'Pants', 'Gloves', 'Boots', 'Suit', 'Rain Gear', 'Other'];
const APPAREL_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom'];
const APPAREL_BRANDS = ['Alpinestars', 'Dainese', 'Shoei', 'Arai', 'Revit', 'TCX', 'Fox', 'Bell', 'Icon', 'Other'];

// Gear specific options
const GEAR_TYPES = ['Helmet', 'Jacket', 'Gloves', 'Boots', 'Pants', 'Armor', 'Communication', 'Navigation', 'Other'];
const GEAR_BRANDS = ['Shoei', 'Arai', 'Alpinestars', 'Dainese', 'Cardo', 'Sena', 'Garmin', 'GoPro', 'Other'];

// Parts specific options
const PART_TYPES = ['Engine', 'Exhaust', 'Brakes', 'Suspension', 'Wheels & Tires', 'Lighting', 'Electronics', 'Body & Fairings', 'Controls', 'Other'];
const PART_COMPATIBILITY = ['Universal', 'Brand Specific', 'Model Specific'];

export default function CreateListingScreen() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showConditionModal, setShowConditionModal] = useState(false);
  const [showBikeTypeModal, setShowBikeTypeModal] = useState(false);
  const [showBrandModal, setShowBrandModal] = useState(false);
  const [showEngineModal, setShowEngineModal] = useState(false);
  const [showApparelTypeModal, setShowApparelTypeModal] = useState(false);
  const [showSizeModal, setShowSizeModal] = useState(false);
  const [showGearTypeModal, setShowGearTypeModal] = useState(false);
  const [showPartTypeModal, setShowPartTypeModal] = useState(false);
  const [showCompatibilityModal, setShowCompatibilityModal] = useState(false);

  const [formData, setFormData] = useState({
    // Basic info
    title: '',
    description: '',
    category: '',
    condition: '',
    price: '',
    location: '',
    
    // Category specific
    bikeType: '',
    bikeBrand: '',
    engineSize: '',
    year: '',
    mileage: '',
    
    apparelType: '',
    apparelBrand: '',
    apparelSize: '',
    
    gearType: '',
    gearBrand: '',
    
    partType: '',
    partCompatibility: '',
    compatibleWith: '',
  });

  const handlePickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission needed', 'Please grant camera roll permissions to upload images.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
        allowsMultipleSelection: true,
      });

      if (!result.canceled) {
        const newImages = result.assets.map(asset => asset.uri);
        setImages([...images, ...newImages].slice(0, 10)); // Limit to 10 images
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  const handleTakePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      
      if (status !== 'granted') {
        Alert.alert('Permission needed', 'Please grant camera permissions to take photos.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled) {
        setImages([...images, result.assets[0].uri].slice(0, 10));
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'Failed to take photo. Please try again.');
    }
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
  };

  const handleCategorySelect = (category) => {
    setFormData({ ...formData, category: category.id });
    setShowCategoryModal(false);
  };

  const handleConditionSelect = (condition) => {
    setFormData({ ...formData, condition });
    setShowConditionModal(false);
  };

  // Handle bike specific selections
  const handleBikeTypeSelect = (type) => {
    setFormData({ ...formData, bikeType: type });
    setShowBikeTypeModal(false);
  };

  const handleBrandSelect = (brand) => {
    setFormData({ ...formData, bikeBrand: brand });
    setShowBrandModal(false);
  };

  const handleEngineSelect = (size) => {
    setFormData({ ...formData, engineSize: size });
    setShowEngineModal(false);
  };

  // Handle apparel specific selections
  const handleApparelTypeSelect = (type) => {
    setFormData({ ...formData, apparelType: type });
    setShowApparelTypeModal(false);
  };

  const handleSizeSelect = (size) => {
    setFormData({ ...formData, apparelSize: size });
    setShowSizeModal(false);
  };

  // Handle gear specific selections
  const handleGearTypeSelect = (type) => {
    setFormData({ ...formData, gearType: type });
    setShowGearTypeModal(false);
  };

  // Handle parts specific selections
  const handlePartTypeSelect = (type) => {
    setFormData({ ...formData, partType: type });
    setShowPartTypeModal(false);
  };

  const handleCompatibilitySelect = (compatibility) => {
    setFormData({ ...formData, partCompatibility: compatibility });
    setShowCompatibilityModal(false);
  };

  const validateStep1 = () => {
    if (!formData.category) {
      Alert.alert('Required', 'Please select a category');
      return false;
    }
    if (!formData.title.trim()) {
      Alert.alert('Required', 'Please enter a title');
      return false;
    }
    if (!formData.description.trim()) {
      Alert.alert('Required', 'Please enter a description');
      return false;
    }
    if (!formData.condition) {
      Alert.alert('Required', 'Please select condition');
      return false;
    }
    if (!formData.price.trim() || isNaN(parseFloat(formData.price)) || parseFloat(formData.price) <= 0) {
      Alert.alert('Required', 'Please enter a valid price');
      return false;
    }
    if (images.length === 0) {
      Alert.alert('Required', 'Please add at least one image');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    switch (formData.category) {
      case 'bike':
        if (!formData.bikeType) {
          Alert.alert('Required', 'Please select bike type');
          return false;
        }
        if (!formData.bikeBrand) {
          Alert.alert('Required', 'Please select brand');
          return false;
        }
        if (!formData.engineSize) {
          Alert.alert('Required', 'Please select engine size');
          return false;
        }
        if (!formData.year || isNaN(parseInt(formData.year)) || parseInt(formData.year) < 1900 || parseInt(formData.year) > new Date().getFullYear() + 1) {
          Alert.alert('Required', 'Please enter a valid year');
          return false;
        }
        if (!formData.mileage || isNaN(parseInt(formData.mileage)) || parseInt(formData.mileage) < 0) {
          Alert.alert('Required', 'Please enter valid mileage');
          return false;
        }
        break;
      
      case 'apparel':
        if (!formData.apparelType) {
          Alert.alert('Required', 'Please select apparel type');
          return false;
        }
        if (!formData.apparelBrand) {
          Alert.alert('Required', 'Please select brand');
          return false;
        }
        if (!formData.apparelSize) {
          Alert.alert('Required', 'Please select size');
          return false;
        }
        break;
      
      case 'gear':
        if (!formData.gearType) {
          Alert.alert('Required', 'Please select gear type');
          return false;
        }
        if (!formData.gearBrand) {
          Alert.alert('Required', 'Please select brand');
          return false;
        }
        break;
      
      case 'part':
        if (!formData.partType) {
          Alert.alert('Required', 'Please select part type');
          return false;
        }
        if (!formData.partCompatibility) {
          Alert.alert('Required', 'Please select compatibility');
          return false;
        }
        if (formData.partCompatibility !== 'Universal' && !formData.compatibleWith.trim()) {
          Alert.alert('Required', 'Please enter what this part is compatible with');
          return false;
        }
        break;
    }
    
    if (!formData.location.trim()) {
      Alert.alert('Required', 'Please enter location');
      return false;
    }
    
    return true;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      handleSubmit();
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      Alert.alert(
        'Success!',
        'Your listing has been created successfully.',
        [
          {
            text: 'View Listing',
            onPress: () => {
              router.back();
              // In real app, navigate to the new listing
            }
          },
          {
            text: 'OK',
            style: 'default'
          }
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to create listing. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderCategorySpecificFields = () => {
    switch (formData.category) {
      case 'bike':
        return (
          <>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Bike Type *</Text>
              <TouchableOpacity 
                style={styles.selectInput}
                onPress={() => setShowBikeTypeModal(true)}
              >
                <Text style={formData.bikeType ? styles.selectText : styles.placeholderText}>
                  {formData.bikeType || 'Select bike type'}
                </Text>
                <ChevronDown size={20} color={UBER_MUTED} />
              </TouchableOpacity>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Brand *</Text>
              <TouchableOpacity 
                style={styles.selectInput}
                onPress={() => setShowBrandModal(true)}
              >
                <Text style={formData.bikeBrand ? styles.selectText : styles.placeholderText}>
                  {formData.bikeBrand || 'Select brand'}
                </Text>
                <ChevronDown size={20} color={UBER_MUTED} />
              </TouchableOpacity>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Engine Size *</Text>
              <TouchableOpacity 
                style={styles.selectInput}
                onPress={() => setShowEngineModal(true)}
              >
                <Text style={formData.engineSize ? styles.selectText : styles.placeholderText}>
                  {formData.engineSize || 'Select engine size'}
                </Text>
                <ChevronDown size={20} color={UBER_MUTED} />
              </TouchableOpacity>
            </View>

            <View style={styles.row}>
              <View style={[styles.formGroup, { flex: 1, marginRight: 8 }]}>
                <Text style={styles.label}>Year *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 2022"
                  value={formData.year}
                  onChangeText={(text) => setFormData({ ...formData, year: text })}
                  keyboardType="numeric"
                  maxLength={4}
                />
              </View>

              <View style={[styles.formGroup, { flex: 1, marginLeft: 8 }]}>
                <Text style={styles.label}>Mileage *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., 5000"
                  value={formData.mileage}
                  onChangeText={(text) => setFormData({ ...formData, mileage: text })}
                  keyboardType="numeric"
                />
              </View>
            </View>
          </>
        );

      case 'apparel':
        return (
          <>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Apparel Type *</Text>
              <TouchableOpacity 
                style={styles.selectInput}
                onPress={() => setShowApparelTypeModal(true)}
              >
                <Text style={formData.apparelType ? styles.selectText : styles.placeholderText}>
                  {formData.apparelType || 'Select apparel type'}
                </Text>
                <ChevronDown size={20} color={UBER_MUTED} />
              </TouchableOpacity>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Brand *</Text>
              <TouchableOpacity 
                style={styles.selectInput}
                onPress={() => setShowBrandModal(true)}
              >
                <Text style={formData.apparelBrand ? styles.selectText : styles.placeholderText}>
                  {formData.apparelBrand || 'Select brand'}
                </Text>
                <ChevronDown size={20} color={UBER_MUTED} />
              </TouchableOpacity>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Size *</Text>
              <TouchableOpacity 
                style={styles.selectInput}
                onPress={() => setShowSizeModal(true)}
              >
                <Text style={formData.apparelSize ? styles.selectText : styles.placeholderText}>
                  {formData.apparelSize || 'Select size'}
                </Text>
                <ChevronDown size={20} color={UBER_MUTED} />
              </TouchableOpacity>
            </View>
          </>
        );

      case 'gear':
        return (
          <>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Gear Type *</Text>
              <TouchableOpacity 
                style={styles.selectInput}
                onPress={() => setShowGearTypeModal(true)}
              >
                <Text style={formData.gearType ? styles.selectText : styles.placeholderText}>
                  {formData.gearType || 'Select gear type'}
                </Text>
                <ChevronDown size={20} color={UBER_MUTED} />
              </TouchableOpacity>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Brand *</Text>
              <TouchableOpacity 
                style={styles.selectInput}
                onPress={() => setShowBrandModal(true)}
              >
                <Text style={formData.gearBrand ? styles.selectText : styles.placeholderText}>
                  {formData.gearBrand || 'Select brand'}
                </Text>
                <ChevronDown size={20} color={UBER_MUTED} />
              </TouchableOpacity>
            </View>
          </>
        );

      case 'part':
        return (
          <>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Part Type *</Text>
              <TouchableOpacity 
                style={styles.selectInput}
                onPress={() => setShowPartTypeModal(true)}
              >
                <Text style={formData.partType ? styles.selectText : styles.placeholderText}>
                  {formData.partType || 'Select part type'}
                </Text>
                <ChevronDown size={20} color={UBER_MUTED} />
              </TouchableOpacity>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Compatibility *</Text>
              <TouchableOpacity 
                style={styles.selectInput}
                onPress={() => setShowCompatibilityModal(true)}
              >
                <Text style={formData.partCompatibility ? styles.selectText : styles.placeholderText}>
                  {formData.partCompatibility || 'Select compatibility'}
                </Text>
                <ChevronDown size={20} color={UBER_MUTED} />
              </TouchableOpacity>
            </View>

            {formData.partCompatibility !== 'Universal' && (
              <View style={styles.formGroup}>
                <Text style={styles.label}>Compatible With *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., Honda CBR600RR 2015-2020"
                  value={formData.compatibleWith}
                  onChangeText={(text) => setFormData({ ...formData, compatibleWith: text })}
                />
              </View>
            )}
          </>
        );

      default:
        return null;
    }
  };

  const renderModal = (title, data, onSelect, visible, setVisible) => (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={() => setVisible(false)}
    >
      <TouchableWithoutFeedback onPress={() => setVisible(false)}>
        <View style={styles.modalOverlay}>
          <TouchableWithoutFeedback>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>{title}</Text>
                <TouchableOpacity onPress={() => setVisible(false)}>
                  <X size={24} color={UBER_DARK} />
                </TouchableOpacity>
              </View>
              <ScrollView style={styles.modalList}>
                {data.map((item, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.modalItem}
                    onPress={() => onSelect(item)}
                  >
                    <Text style={styles.modalItemText}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );

  return (
    <View style={styles.container} edges={['top']}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => step === 1 ? router.back() : setStep(1)}
        >
          <ArrowLeft color={UBER_DARK} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {step === 1 ? 'Create Listing' : 'Add Details'}
        </Text>
        <View style={{ width: 44 }} />
      </View>

      {/* Progress Steps */}
      <View style={styles.progressContainer}>
        <View style={styles.progressStep}>
          <View style={[styles.progressCircle, step >= 1 && styles.progressCircleActive]}>
            <Text style={[styles.progressNumber, step >= 1 && styles.progressNumberActive]}>1</Text>
          </View>
          <Text style={styles.progressLabel}>Basic Info</Text>
        </View>
        
        <View style={styles.progressLine} />
        
        <View style={styles.progressStep}>
          <View style={[styles.progressCircle, step >= 2 && styles.progressCircleActive]}>
            <Text style={[styles.progressNumber, step >= 2 && styles.progressNumberActive]}>2</Text>
          </View>
          <Text style={styles.progressLabel}>Details</Text>
        </View>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {step === 1 ? (
          <>
            {/* Category Selection */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>What are you selling? *</Text>
              <View style={styles.categoryGrid}>
                {CATEGORIES.map((category) => (
                  <TouchableOpacity
                    key={category.id}
                    style={[
                      styles.categoryCard,
                      formData.category === category.id && styles.categoryCardActive
                    ]}
                    onPress={() => handleCategorySelect(category)}
                  >
                    <Text style={styles.categoryIcon}>{category.icon}</Text>
                    <Text style={[
                      styles.categoryLabel,
                      formData.category === category.id && styles.categoryLabelActive
                    ]}>
                      {category.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Images */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Photos *</Text>
              <Text style={styles.sectionSubtitle}>Add up to 10 photos</Text>
              
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.imagesScroll}>
                {images.map((uri, index) => (
                  <View key={index} style={styles.imageContainer}>
                    <Image source={{ uri }} style={styles.image} />
                    <TouchableOpacity 
                      style={styles.removeImageButton}
                      onPress={() => removeImage(index)}
                    >
                      <X size={16} color={UBER_WHITE} />
                    </TouchableOpacity>
                  </View>
                ))}
                
                {images.length < 10 && (
                  <TouchableOpacity style={styles.addImageButton} onPress={() => {
                    Alert.alert(
                      'Add Photo',
                      '',
                      [
                        { text: 'Take Photo', onPress: handleTakePhoto },
                        { text: 'Choose from Library', onPress: handlePickImage },
                        { text: 'Cancel', style: 'cancel' }
                      ]
                    );
                  }}>
                    <Camera size={32} color={UBER_MUTED} />
                    <Text style={styles.addImageText}>Add Photo</Text>
                  </TouchableOpacity>
                )}
              </ScrollView>
            </View>

            {/* Basic Info */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Basic Information</Text>
              
              <View style={styles.formGroup}>
                <Text style={styles.label}>Title *</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., Yamaha R1 2022 - Excellent Condition"
                  value={formData.title}
                  onChangeText={(text) => setFormData({ ...formData, title: text })}
                  maxLength={100}
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.label}>Description *</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="Describe your item in detail..."
                  value={formData.description}
                  onChangeText={(text) => setFormData({ ...formData, description: text })}
                  multiline
                  numberOfLines={4}
                  textAlignVertical="top"
                  maxLength={2000}
                />
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.label}>Condition *</Text>
                <TouchableOpacity 
                  style={styles.selectInput}
                  onPress={() => setShowConditionModal(true)}
                >
                  <Text style={formData.condition ? styles.selectText : styles.placeholderText}>
                    {formData.condition || 'Select condition'}
                  </Text>
                  <ChevronDown size={20} color={UBER_MUTED} />
                </TouchableOpacity>
              </View>

              <View style={styles.formGroup}>
                <Text style={styles.label}>Price *</Text>
                <View style={styles.priceContainer}>
                  <Text style={styles.currencySymbol}>$</Text>
                  <TextInput
                    style={[styles.input, styles.priceInput]}
                    placeholder="0.00"
                    value={formData.price}
                    onChangeText={(text) => setFormData({ ...formData, price: text })}
                    keyboardType="decimal-pad"
                  />
                </View>
              </View>
            </View>
          </>
        ) : (
          <>
            {/* Category Specific Details */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                {formData.category === 'bike' ? 'Bike Details' :
                 formData.category === 'apparel' ? 'Apparel Details' :
                 formData.category === 'gear' ? 'Gear Details' : 'Parts Details'}
              </Text>
              
              {renderCategorySpecificFields()}

              <View style={styles.formGroup}>
                <Text style={styles.label}>Location *</Text>
                <View style={styles.locationInput}>
                  <MapPin size={20} color={UBER_MUTED} style={styles.locationIcon} />
                  <TextInput
                    style={[styles.input, styles.locationTextInput]}
                    placeholder="City, State or Zip Code"
                    value={formData.location}
                    onChangeText={(text) => setFormData({ ...formData, location: text })}
                  />
                </View>
              </View>
            </View>

            {/* Contact Information */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Contact Information</Text>
              <Text style={styles.sectionSubtitle}>
                Your contact info will be shared with potential buyers
              </Text>
              
              <View style={styles.infoBox}>
                <Text style={styles.infoText}>
                  • Your profile information will be used{'\n'}
                  • Buyers can contact you via in-app messaging{'\n'}
                  • Never share personal contact info in the description
                </Text>
              </View>
            </View>
          </>
        )}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        {step === 2 && (
          <TouchableOpacity 
            style={styles.backButtonFooter}
            onPress={() => setStep(1)}
            disabled={loading}
          >
            <ArrowLeft size={20} color={UBER_PRIMARY} />
            <Text style={styles.backButtonText}>Back</Text>
          </TouchableOpacity>
        )}
        
        <TouchableOpacity 
          style={[styles.nextButton, loading && styles.nextButtonDisabled]}
          onPress={handleNext}
          disabled={loading}
        >
          <Text style={styles.nextButtonText}>
            {loading ? 'Creating...' : step === 1 ? 'Continue' : 'Publish Listing'}
          </Text>
          {!loading && step === 2 && <Upload size={20} color={UBER_WHITE} style={{ marginLeft: 8 }} />}
        </TouchableOpacity>
      </View>

      {/* Modals */}
      {renderModal('Select Condition', CONDITIONS, handleConditionSelect, showConditionModal, setShowConditionModal)}
      {renderModal('Select Bike Type', BIKE_TYPES, handleBikeTypeSelect, showBikeTypeModal, setShowBikeTypeModal)}
      {renderModal('Select Brand', formData.category === 'bike' ? BIKE_BRANDS : 
        formData.category === 'apparel' ? APPAREL_BRANDS : GEAR_BRANDS, 
        formData.category === 'bike' ? handleBrandSelect : 
        formData.category === 'apparel' ? (brand) => setFormData({...formData, apparelBrand: brand}) : 
        (brand) => setFormData({...formData, gearBrand: brand}), 
        showBrandModal, setShowBrandModal)}
      {renderModal('Select Engine Size', ENGINE_SIZES, handleEngineSelect, showEngineModal, setShowEngineModal)}
      {renderModal('Select Apparel Type', APPAREL_TYPES, handleApparelTypeSelect, showApparelTypeModal, setShowApparelTypeModal)}
      {renderModal('Select Size', APPAREL_SIZES, handleSizeSelect, showSizeModal, setShowSizeModal)}
      {renderModal('Select Gear Type', GEAR_TYPES, handleGearTypeSelect, showGearTypeModal, setShowGearTypeModal)}
      {renderModal('Select Part Type', PART_TYPES, handlePartTypeSelect, showPartTypeModal, setShowPartTypeModal)}
      {renderModal('Select Compatibility', PART_COMPATIBILITY, handleCompatibilitySelect, showCompatibilityModal, setShowCompatibilityModal)}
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
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 16,
    backgroundColor: UBER_WHITE,
    borderBottomWidth: 1,
    borderBottomColor: UBER_BORDER,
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
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: UBER_DARK,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 24,
    paddingHorizontal: 24,
    backgroundColor: UBER_WHITE,
  },
  progressStep: {
    alignItems: 'center',
  },
  progressCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: UBER_SURFACE,
    borderWidth: 2,
    borderColor: UBER_BORDER,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  progressCircleActive: {
    backgroundColor: UBER_PRIMARY,
    borderColor: UBER_PRIMARY,
  },
  progressNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: UBER_MUTED,
  },
  progressNumberActive: {
    color: UBER_WHITE,
  },
  progressLabel: {
    fontSize: 14,
    color: UBER_MUTED,
    fontWeight: '500',
  },
  progressLine: {
    flex: 1,
    height: 2,
    backgroundColor: UBER_BORDER,
    marginHorizontal: 16,
    marginTop: -18,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: UBER_BORDER,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: UBER_DARK,
    marginBottom: 16,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: UBER_MUTED,
    marginBottom: 16,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  categoryCard: {
    width: (width - 72) / 2,
    backgroundColor: UBER_SURFACE,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: UBER_BORDER,
  },
  categoryCardActive: {
    backgroundColor: `${UBER_PRIMARY}10`,
    borderColor: UBER_PRIMARY,
  },
  categoryIcon: {
    fontSize: 32,
    marginBottom: 12,
  },
  categoryLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: UBER_DARK,
    textAlign: 'center',
  },
  categoryLabelActive: {
    color: UBER_PRIMARY,
  },
  imagesScroll: {
    flexDirection: 'row',
  },
  imageContainer: {
    position: 'relative',
    marginRight: 12,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 12,
  },
  removeImageButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addImageButton: {
    width: 120,
    height: 120,
    backgroundColor: UBER_SURFACE,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: UBER_BORDER,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addImageText: {
    fontSize: 14,
    color: UBER_MUTED,
    marginTop: 8,
  },
  formGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: UBER_DARK,
    marginBottom: 8,
  },
  input: {
    backgroundColor: UBER_SURFACE,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: UBER_DARK,
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  selectInput: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: UBER_SURFACE,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: UBER_BORDER,
  },
  selectText: {
    fontSize: 16,
    color: UBER_DARK,
  },
  placeholderText: {
    fontSize: 16,
    color: UBER_MUTED,
  },
  row: {
    flexDirection: 'row',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: UBER_SURFACE,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: UBER_BORDER,
    paddingLeft: 16,
  },
  currencySymbol: {
    fontSize: 16,
    fontWeight: '600',
    color: UBER_MUTED,
    marginRight: 8,
  },
  priceInput: {
    flex: 1,
    borderWidth: 0,
    paddingLeft: 0,
  },
  locationInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: UBER_SURFACE,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: UBER_BORDER,
    paddingLeft: 16,
  },
  locationIcon: {
    marginRight: 12,
  },
  locationTextInput: {
    flex: 1,
    borderWidth: 0,
    paddingLeft: 0,
  },
  infoBox: {
    backgroundColor: `${UBER_PRIMARY}10`,
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: `${UBER_PRIMARY}20`,
  },
  infoText: {
    fontSize: 14,
    color: UBER_MUTED,
    lineHeight: 20,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 24,
    paddingBottom: Platform.OS === 'ios' ? 34 : 24,
    backgroundColor: UBER_WHITE,
    borderTopWidth: 1,
    borderTopColor: UBER_BORDER,
  },
  backButtonFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 16,
  },
  backButtonText: {
    fontSize: 16,
    color: UBER_PRIMARY,
    fontWeight: '600',
    marginLeft: 8,
  },
  nextButton: {
    flex: 1,
    backgroundColor: UBER_PRIMARY,
    borderRadius: 12,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  nextButtonDisabled: {
    opacity: 0.6,
  },
  nextButtonText: {
    color: UBER_WHITE,
    fontSize: 18,
    fontWeight: '700',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: UBER_WHITE,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: UBER_BORDER,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: UBER_DARK,
  },
  modalList: {
    maxHeight: 400,
  },
  modalItem: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: UBER_BORDER,
  },
  modalItemText: {
    fontSize: 16,
    color: UBER_DARK,
  },
});