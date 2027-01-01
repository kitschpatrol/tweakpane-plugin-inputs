import type { TpPlugin } from '@tweakpane/core'
import { StepperInputPlugin } from './stepper/plugin'
import pluginCss from './styles/plugin.scss?inline'

export const id = 'inputs'
// Re-exporting the ?inline import directly makes tsdown emit a separate CSS chunk that the builds and
// the bundled .d.ts import, instead of keeping each build and the types self-contained.
// eslint-disable-next-line unicorn/prefer-export-from
export const css = pluginCss
export const plugins: TpPlugin[] = [StepperInputPlugin]

export * from './stepper/controller/stepper-buttons'
export * from './stepper/controller/stepper-text'
export * from './stepper/model/stepper'
export type { StepperInputParams } from './stepper/plugin'
export * from './stepper/view/stepper-buttons'
export * from './stepper/view/stepper-text'
