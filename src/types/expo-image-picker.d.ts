/**
 * Type declarations for expo-image-picker
 * This is an optional dependency that gets dynamically imported
 */

declare module 'expo-image-picker' {
  export interface ImagePickerAsset {
    uri: string;
    width: number;
    height: number;
    fileName?: string;
    fileSize?: number;
    mimeType?: string;
    type?: 'image' | 'video';
  }

  export interface ImagePickerResult {
    canceled: boolean;
    assets?: ImagePickerAsset[];
  }

  export interface PermissionResponse {
    granted: boolean;
    canAskAgain: boolean;
    expires: string;
    status: string;
  }

  export enum MediaTypeOptions {
    All = 'All',
    Videos = 'Videos',
    Images = 'Images',
  }

  export interface ImagePickerOptions {
    mediaTypes?: MediaTypeOptions;
    allowsEditing?: boolean;
    allowsMultipleSelection?: boolean;
    aspect?: [number, number];
    quality?: number;
    selectionLimit?: number;
  }

  export function requestMediaLibraryPermissionsAsync(): Promise<PermissionResponse>;
  export function requestCameraPermissionsAsync(): Promise<PermissionResponse>;
  export function launchImageLibraryAsync(
    options?: ImagePickerOptions
  ): Promise<ImagePickerResult>;
  export function launchCameraAsync(
    options?: ImagePickerOptions
  ): Promise<ImagePickerResult>;
}
