import { mount } from '@vue/test-utils';
import { describe, it, expect, vi } from 'vitest';
import PrivacyAgreementModal from '../../user/PrivacyAgreementModal.vue';
import InformationSection from '../../common/InformationSection.vue';

describe('PrivacyAgreementModal.vue', () => {
  it('renders correctly with the provided sections', () => {
    const wrapper = mount(PrivacyAgreementModal);

    // Check if the title and subtitle are rendered
    expect(wrapper.find('h1').text()).toBe('Personvern');
    expect(wrapper.find('h2').text()).toBe('Sist oppdatert: 22. april 2025');

    // Check if the InformationSection component is rendered
    const informationSection = wrapper.findComponent(InformationSection);
    expect(informationSection.exists()).toBe(true);

    // Check if the sections prop is passed correctly to InformationSection
    expect(informationSection.props('sections')).toEqual([
      {
        title: "1. Hvilke opplysninger vi samler inn",
        subtitle: "Når du bruker våre tjenester, kan vi samle inn følgende personopplysninger:",
        listItems: [
          "Navn – for å identifisere deg som bruker",
          "Adresse – for leveranser eller tjenestetilpasning",
          "Lokasjon (GPS-koordinater eller IP-basert) – for funksjoner som kart, anbefalinger eller stedstjenester",
        ],
      },
      {
        title: "2. Hvordan vi bruker opplysningene",
        subtitle: "Opplysningene brukes til følgende formål:",
        listItems: [
          "For å levere og forbedre våre tjenester",
          "For å tilpasse innhold basert på din lokasjon",
          "For å sende deg relevant informasjon og varsler",
          "For å etterleve rettslige forpliktelser",
        ],
      },
      {
        title: "3. Lagring og sikkerhet",
        subtitle:
          "Dine personopplysninger lagres sikkert og behandles i tråd med gjeldende personvernlovgivning (herunder EUs personvernforordning, GDPR). Tilgangen til opplysningene er begrenset til autoriserte personer.",
      },
      {
        title: "4. Dine rettigheter",
        subtitle: "Du har rett til:",
        listItems: [
          "Å be om innsyn i hvilke opplysninger vi har lagret om deg",
          "Å be om retting eller sletting av opplysninger",
          "Å protestere mot eller begrense behandlingen",
          "Å trekke tilbake samtykke",
        ],
        description:
          "For å utøve dine rettigheter, kontakt oss på [din kontakt-e-post].",
      },
      {
        title: "5. Tredjepartsdeling",
        subtitle:
          "Vi deler ikke dine personopplysninger med tredjeparter uten ditt samtykke, med mindre det er nødvendig for å levere tjenesten (for eksempel karttjenester) eller vi er pålagt det ved lov.",
      },
    ]);
  });

  it('emits close event when the close button is clicked', async () => {
    const wrapper = mount(PrivacyAgreementModal);

    const closeButton = wrapper.find('button.button');
    await closeButton.trigger('click');

    // Check if the close event is emitted
    expect(wrapper.emitted('close')).toBeTruthy();
    expect(wrapper.emitted('close')!.length).toBe(1);
  });

  it('emits close event when clicking outside the modal content', async () => {
    const wrapper = mount(PrivacyAgreementModal);

    const modalOverlay = wrapper.find('.modal-overlay');
    await modalOverlay.trigger('click');

    // Check if the close event is emitted
    expect(wrapper.emitted('close')).toBeTruthy();
    expect(wrapper.emitted('close')!.length).toBe(1);
  });

  it('does not emit close event when clicking inside the modal content', async () => {
    const wrapper = mount(PrivacyAgreementModal);

    const modalContent = wrapper.find('.modal-content');
    await modalContent.trigger('click');

    // Check if the close event is not emitted
    expect(wrapper.emitted('close')).toBeFalsy();
  });
});
