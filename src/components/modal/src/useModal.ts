import { computed, getCurrentInstance, nextTick, reactive, ref, toRaw, unref, watchEffect } from 'vue'
import { ModalInstance, UseModalReturnType, ReturnMethods, ModalProps, UseModalInnerReturnType } from '@cps/modal'
import { error, isEqual, isFunction, tryOnUnmounted } from '@/utils'

const dataTransferRef = reactive<any>({})

const visibleData = reactive<{ [key: number]: boolean }>({})

export const useModal = (): UseModalReturnType => {
  if (!getCurrentInstance()) {
    throw new Error('useModal() 只能在 setup() 或功能组件中使用!')
  }
  const modal = ref<ModalInstance | null>(null)
  // @ts-ignore
  const loaded = ref<Nullable<boolean>>(false)
  const uid = ref<string>('')

  const register = (modalInstance: ModalInstance, uuid: string) => {
    import.meta.env.PROD &&
      tryOnUnmounted(() => {
        modal.value = null
        loaded.value = null
        dataTransferRef[unref(uid)] = null
      })
    if (unref(loaded) && import.meta.env.PROD && modalInstance === unref(modal)) {
      return
    }
    uid.value = uuid
    modal.value = modalInstance
    loaded.value = true

    modalInstance.emitVisible = (visible: boolean, uid: number) => {
      visibleData[uid] = visible
    }
  }

  const getInstance = () => {
    const instance = unref(modal)
    if (!instance) {
      error('useModal 实例未定义!')
    }
    return instance
  }
  const methods: ReturnMethods = {
    setModalProps: (props: Partial<ModalProps>): void => {
      getInstance()?.setModalProps(props)
    },

    getVisible: computed((): boolean => {
      return visibleData[~~unref(uid)]
    }),

    openModal: <T = any>(visible = true, data?: T, openOnSet = true): void => {
      getInstance()?.setModalProps({
        visible: visible,
      })
      if (!data) {
        return
      }

      if (openOnSet) {
        dataTransferRef[unref(uid)] = null
        dataTransferRef[unref(uid)] = toRaw(data)
        return
      }
      const equal = isEqual(toRaw(dataTransferRef[unref(uid)]), toRaw(data))
      if (!equal) {
        dataTransferRef[unref(uid)] = toRaw(data)
      }
    },
    closeModal: () => {
      getInstance()?.setModalProps({ visible: false })
    },
  }

  return [register, methods]
}

// @ts-ignore
export const useModalInner = (callbackFn?: AnyFunction<any>): UseModalInnerReturnType => {
  // @ts-ignore
  const modalInstanceRef = ref<Nullable<ModalInstance>>(null)
  const currentInstance = getCurrentInstance()
  const uidRef = ref<string>('')

  if (!getCurrentInstance()) {
    throw new Error('useModalInner() 只能在 setup() 或功能组件中使用!')
  }

  const getInstance = () => {
    const instance = unref(modalInstanceRef)
    if (!instance) {
      error('useModalInner 实例未定义!')
      return
    }
    return instance
  }

  const register = (modalInstance: ModalInstance, uuid: string) => {
    import.meta.env.PROD &&
      tryOnUnmounted(() => {
        modalInstanceRef.value = null
      })

    uidRef.value = uuid
    modalInstanceRef.value = modalInstance
    currentInstance?.emit('register', modalInstance, uuid)
  }

  watchEffect(() => {
    const data = dataTransferRef[unref(uidRef)]
    if (!data) return
    if (!callbackFn || !isFunction(callbackFn)) return
    nextTick(() => {
      callbackFn(data)
    })
  })

  return [
    register,
    {
      changeOkLoading: (loading = true) => {
        getInstance()?.setModalProps({ okLoading: loading })
      },
      getVisible: computed((): boolean => {
        return visibleData[~~unref(uidRef)]
      }),
      closeModal: () => {
        getInstance()?.setModalProps({ visible: false })
      },

      setModalProps: (props: Partial<ModalProps>) => {
        getInstance()?.setModalProps(props)
      },
    },
  ]
}
