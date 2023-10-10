import type { LineSeriesOption, XAXisComponentOption, YAXisComponentOption } from 'echarts'
import { graphic } from 'echarts'

export function useChart() {
  const colorLinearGradient = (form: string, to: string) => {
    return new graphic.LinearGradient(0, 0, 0, 1, [
      { offset: 0, color: form },
      { offset: 1, color: to },
    ])
  }
  const xAxisDefault = (config: XAXisComponentOption = {}): XAXisComponentOption => {
    return {
      type: 'category',
      // 标签偏移量
      offset: 2,
      // 对齐网格线
      boundaryGap: false,
      // 坐标轴标签
      axisLabel: {
        color: '#4E5969',
      },
      // 坐标轴轴线
      axisLine: {
        show: false,
      },
      // 坐标轴刻度
      axisTick: {
        show: false,
      },
      // 竖向网格线
      splitLine: {
        show: true,
        lineStyle: {
          color: '#E5E8EF',
        },
      },
      // 鼠标竖线
      axisPointer: {
        show: true,
        lineStyle: {
          color: '#23ADFF',
          width: 2,
        },
      },
      ...config,
    }
  }
  const yAxisDefault = (config: YAXisComponentOption = {}): YAXisComponentOption => {
    return {
      type: 'value',
      // 坐标轴轴线
      axisLine: {
        show: false,
      },
      // 竖向网格线
      splitLine: {
        show: true,
        lineStyle: {
          type: 'dashed',
          color: '#E5E8EF',
        },
      },
      ...config && config,
    }
  }
  const lineSeriesDefault = (config: LineSeriesOption = {}, color = { form: 'rgba(248,235,180,1)', to: 'rgba(251,196,0,1)' }): LineSeriesOption => {
    const areaStyleForm = color.form.replace(/[^,(]*\)$/, `${0.16})`)
    const areaStyleTo = color.form.replace(/[^,(]*\)$/, `${0})`)
    return {
      type: 'line',
      // 折线图的高亮状态 淡出范围为系列
      emphasis: {
        focus: 'series',
        itemStyle: {
          borderWidth: 2,
        },
      },
      // 折线图下方区域背景
      areaStyle: {
        opacity: 0.8,
        color: colorLinearGradient(areaStyleForm, areaStyleTo),
      },
      // 线条样式
      lineStyle: {
        width: 3,
        color: colorLinearGradient(color.form, color.to),
      },
      // 是否显示 symbol, 如果 false 则只有在 tooltip hover 的时候显示。
      showSymbol: false,
      // 是否平滑视觉引导线，默认不平滑，可以设置成 true 平滑显示，也可以设置为 0 到 1 的值，表示平滑程度。
      smooth: true,
      ...config,
    }
  }
  return { xAxisDefault, yAxisDefault, lineSeriesDefault, colorLinearGradient }
}
