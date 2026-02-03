import { useState } from 'react';
import {
  Modal,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Button } from '../../shared/components/Button';
import tw from '../../shared/utils/tailwind';

export const FilterBar = ({ visible, onClose, onApply }) => {
  const [filters, setFilters] = useState({
    priceRange: [0, 10000],
    condition: 'any',
    location: '',
    sortBy: 'newest',
  });

  const conditions = [
    { id: 'any', label: 'Any Condition' },
    { id: 'new', label: 'Brand New' },
    { id: 'like_new', label: 'Like New' },
    { id: 'good', label: 'Good' },
    { id: 'fair', label: 'Fair' },
  ];

  const sortOptions = [
    { id: 'newest', label: 'Newest First' },
    { id: 'price_low', label: 'Price: Low to High' },
    { id: 'price_high', label: 'Price: High to Low' },
    { id: 'rating', label: 'Highest Rated' },
    { id: 'distance', label: 'Nearest First' },
  ];

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={tw('flex-1 justify-end bg-black/50')}>
        <View style={tw(
          'bg-white rounded-t-3xl max-h-[80%]',
          'pt-6 px-6 pb-8'
        )}>
          <View style={tw('flex-row justify-between items-center mb-6')}>
            <Text style={tw('text-2xl font-bold text-neutral-900')}>
              Filters
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Text style={tw('text-2xl')}>✕</Text>
            </TouchableOpacity>
          </View>
          
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Price Range */}
            <View style={tw('mb-6')}>
              <Text style={tw('text-lg font-semibold text-neutral-900 mb-3')}>
                Price Range
              </Text>
              <View style={tw('flex-row justify-between items-center')}>
                <Text style={tw('text-neutral-600')}>
                  ${filters.priceRange[0]}
                </Text>
                <Text style={tw('text-neutral-600')}>
                  ${filters.priceRange[1]}+
                </Text>
              </View>
              {/* Slider would go here */}
            </View>
            
            {/* Condition */}
            <View style={tw('mb-6')}>
              <Text style={tw('text-lg font-semibold text-neutral-900 mb-3')}>
                Condition
              </Text>
              <View style={tw('flex-row flex-wrap gap-2')}>
                {conditions.map((condition) => (
                  <TouchableOpacity
                    key={condition.id}
                    onPress={() => setFilters({ ...filters, condition: condition.id })}
                    style={tw(
                      'px-4 py-2 rounded-full',
                      filters.condition === condition.id
                        ? 'bg-primary-600'
                        : 'bg-neutral-100'
                    )}
                  >
                    <Text style={tw(
                      filters.condition === condition.id
                        ? 'text-white'
                        : 'text-neutral-700'
                    )}>
                      {condition.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            
            {/* Sort By */}
            <View style={tw('mb-8')}>
              <Text style={tw('text-lg font-semibold text-neutral-900 mb-3')}>
                Sort By
              </Text>
              <View style={tw('gap-2')}>
                {sortOptions.map((option) => (
                  <TouchableOpacity
                    key={option.id}
                    onPress={() => setFilters({ ...filters, sortBy: option.id })}
                    style={tw(
                      'flex-row items-center justify-between py-3 px-4 rounded-xl',
                      filters.sortBy === option.id
                        ? 'bg-primary-50 border border-primary-200'
                        : 'bg-neutral-50'
                    )}
                  >
                    <Text style={tw(
                      'text-neutral-700',
                      filters.sortBy === option.id && 'font-semibold'
                    )}>
                      {option.label}
                    </Text>
                    {filters.sortBy === option.id && (
                      <Text style={tw('text-primary-600')}>✓</Text>
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </ScrollView>
          
          <View style={tw('flex-row gap-3')}>
            <Button
              title="Reset"
              variant="outline"
              style={tw('flex-1')}
              onPress={() => setFilters({
                priceRange: [0, 10000],
                condition: 'any',
                location: '',
                sortBy: 'newest',
              })}
            />
            <Button
              title="Apply Filters"
              style={tw('flex-1')}
              onPress={() => {
                onApply(filters);
              }}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};