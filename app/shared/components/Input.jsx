import { useState } from 'react';
import {
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { tw } from '../utils/tailwind';

export const Input = ({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  helperText,
  leftIcon,
  rightIcon,
  secureTextEntry,
  multiline,
  numberOfLines,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  style,
  inputStyle,
  labelStyle,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <View style={tw('mb-4', style)}>
      {label && (
        <Text style={[
          tw('text-neutral-700 font-medium mb-2 text-sm'),
          labelStyle
        ]}>
          {label}
        </Text>
      )}
      
      <View style={tw('relative')}>
        {leftIcon && (
          <View style={tw('absolute left-3 top-3 z-10')}>
            {leftIcon}
          </View>
        )}
        
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={secureTextEntry && !showPassword}
          multiline={multiline}
          numberOfLines={numberOfLines || (multiline ? 4 : 1)}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          style={[
            tw(
              'bg-white border border-neutral-200 rounded-xl px-4 py-3 text-base',
              leftIcon && 'pl-10',
              (rightIcon || secureTextEntry) && 'pr-10',
              multiline && 'min-h-[100px] text-align-vertical: top',
              error ? 'border-danger' : 'border-neutral-200',
              'focus:border-primary-500'
            ),
            inputStyle
          ]}
          {...props}
        />
        
        {secureTextEntry ? (
          <TouchableOpacity
            onPress={() => setShowPassword(!showPassword)}
            style={tw('absolute right-3 top-3')}
          >
            <Text style={tw('text-neutral-500')}>
              {showPassword ? '🙈' : '👁️'}
            </Text>
          </TouchableOpacity>
        ) : rightIcon ? (
          <View style={tw('absolute right-3 top-3')}>
            {rightIcon}
          </View>
        ) : null}
      </View>
      
      {helperText && !error && (
        <Text style={tw('text-neutral-500 text-sm mt-1')}>
          {helperText}
        </Text>
      )}
      
      {error && (
        <Text style={tw('text-danger text-sm mt-1')}>
          {error}
        </Text>
      )}
    </View>
  );
};