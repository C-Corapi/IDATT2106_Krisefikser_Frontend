import { mount } from '@vue/test-utils';
import { describe, it, expect } from 'vitest';
import PrepStatus from '../../storage/PrepStatus.vue';

describe('Preparedness.vue', () => {
  it('renders all categories and overall section', () => {
    const wrapper = mount(PrepStatus, {
    })

    // Check all category titles exist
    expect(wrapper.text()).toContain('Mat & Drikke')
    expect(wrapper.text()).toContain('Utstyr')
    expect(wrapper.text()).toContain('Quiz')
    expect(wrapper.text()).toContain('Sammenlagt')

    // Check percentages are rendered
    expect(wrapper.findAll('.percentage').at(0)?.text()).toBe('75%')
    expect(wrapper.findAll('.percentage').at(1)?.text()).toBe('50%')
    expect(wrapper.findAll('.percentage').at(2)?.text()).toBe('60%')
    expect(wrapper.find('.percentage.overall').text()).toBe('66%')

    // Check progress bars are rendered
    const progressBars = wrapper.findAll('.progress')
    expect(progressBars.length).toBe(4)

    // Check progress bar widths
    expect(progressBars[0].attributes('style')).toContain('width: 75%')
    expect(progressBars[1].attributes('style')).toContain('width: 50%')
    expect(progressBars[2].attributes('style')).toContain('width: 60%')
    expect(progressBars[3].attributes('style')).toContain('width: 66%')
  })
})
