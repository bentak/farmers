import {
    ActivityIndicator,
    Text,
    TouchableOpacity
} from 'react-native';
import { tw } from '../utils/tailwind';

export const Button = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  leftIcon,
  rightIcon,
  style,
  textStyle,
  children,
  ...props
}) => {
  const getVariantStyle = () => {
    switch (variant) {
      case 'primary':
        return 'bg-primary-600';
      case 'secondary':
        return 'bg-secondary-500';
      case 'outline':
        return 'bg-transparent border border-neutral-300';
      case 'ghost':
        return 'bg-transparent';
      case 'danger':
        return 'bg-danger';
      default:
        return 'bg-primary-600';
    }
  };

  const getTextColor = () => {
    switch (variant) {
      case 'primary':
      case 'secondary':
      case 'danger':
        return 'text-white';
      case 'outline':
        return 'text-neutral-800';
      case 'ghost':
        return 'text-primary-600';
      default:
        return 'text-white';
    }
  };

  const getSizeStyle = () => {
    switch (size) {
      case 'sm':
        return 'py-2 px-4';
      case 'md':
        return 'py-3 px-6';
      case 'lg':
        return 'py-4 px-8';
      default:
        return 'py-3 px-6';
    }
  };

  const getTextSize = () => {
    switch (size) {
      case 'sm':
        return 'text-sm';
      case 'md':
        return 'text-base';
      case 'lg':
        return 'text-lg';
      default:
        return 'text-base';
    }
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        tw(
          `${getVariantStyle()} ${getSizeStyle()} rounded-2xl 
          flex-row items-center justify-center`,
          disabled || loading ? 'opacity-50' : 'active:opacity-80'
        ),
        variant === 'outline' && tw('border border-neutral-300'),
        style
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator 
          size="small" 
          color={variant === 'outline' ? '#2563EB' : '#FFFFFF'} 
        />
      ) : (
        <>
          {leftIcon && <View style={tw('mr-2')}>{leftIcon}</View>}
          {title && (
            <Text style={[
              tw(
                `${getTextColor()} ${getTextSize()} 
                font-semibold text-center`
              ),
              textStyle
            ]}>
              {title}
            </Text>
          )}
          {children}
          {rightIcon && <View style={tw('ml-2')}>{rightIcon}</View>}
        </>
      )}
    </TouchableOpacity>
  );
};