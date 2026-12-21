import { useTexture } from '@react-three/drei'
import { useMemo, useEffect } from 'react'
import { RepeatWrapping, SRGBColorSpace } from 'three'

export default function useTiledTexture(
    path: string,
    repeatX = 1,
    repeatY = 1,
    anisotropy = 16
) {
    const source = useTexture(path)

    const texture = useMemo(() => {
        const copy = source.clone()

        copy.wrapS = RepeatWrapping
        copy.wrapT = RepeatWrapping
        copy.repeat.set(repeatX, repeatY)
        copy.colorSpace = SRGBColorSpace
        copy.anisotropy = anisotropy
        copy.needsUpdate = true

        return copy
    }, [source, repeatX, repeatY, anisotropy])

    useEffect(() => {
        return () => texture.dispose()
    }, [texture])

    return texture
}