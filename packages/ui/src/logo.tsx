import { Image, Text, XStack } from 'tamagui'
import logoAsset from '../assets/logo.webp'

type LogoProps = {
  name?: string
  size?: number
}

type BundledImage = number | string | { src: string; uri?: string }

function logoSrc(asset: BundledImage) {
  if (typeof asset === 'string' || typeof asset === 'number') return asset
  return asset.uri ?? asset.src
}

export function Logo({ name = 'Tori', size = 34 }: LogoProps) {
  const iconSize = Math.round(size * 1.1)
  const fontSize = Math.round(size * 0.53)

  return (
    <XStack
      items="center"
      gap={8}
    >
      <Image
        src={logoSrc(logoAsset) as string}
        width={iconSize}
        height={iconSize}
        objectFit="contain"
        accessibilityLabel={name}
      />
      <Text
        fontFamily="Inter"
        fontSize={fontSize}
        lineHeight={fontSize + 4}
        color="#1C1E1A"
        letterSpacing={-0.3}
      >
        {name}
      </Text>
    </XStack>
  )
}
