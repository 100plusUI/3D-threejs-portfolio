// import { useGLTF, useAnimations } from '@react-three/drei'
// import { useEffect, useState } from 'react'

// const Human = (props) => {
//   const { scene, animations } = useGLTF('models/human/arina.glb')
//   const { actions } = useAnimations(animations, scene)
//   const [currentAnim, setCurrentAnim] = useState('mixamo.com')

//   useEffect(() => {
//     if (!actions) return

//     // Останавливаем все остальные анимации
//     Object.values(actions).forEach(a => a.stop())

//     // Запускаем выбранную
//     actions[currentAnim]?.reset().fadeIn(0.5).play()
//   }, [actions, currentAnim])

//   return (
//     <primitive object={scene} {...props} />
//   )
// }

// export default Human
import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader'
import { AnimationMixer } from 'three'

const Human = (props) => {
  const group = useRef()
  const mixer = useRef()

  useEffect(() => {
    const loader = new FBXLoader()
    loader.load('/models/human/sitting.fbx', (fbx) => {
      // Очищаем группу, чтобы не дублировать модели
      group.current.clear()

      // Добавляем модель в группу
      group.current.add(fbx)

      // Создаём миксер для анимации
      mixer.current = new AnimationMixer(fbx)

      // Запускаем первую анимацию, если есть
      if (fbx.animations.length) {
        const action = mixer.current.clipAction(fbx.animations[0])
        //action.timeScale = 0.5; // Замедление в 2 раза
        action.reset().fadeIn(0.5).play()
      }
    })
  }, [])

  // Обновляем анимацию каждый кадр
  useFrame((state, delta) => {
    mixer.current?.update(delta)
  })

  return <group ref={group} {...props} />
}

export default Human
