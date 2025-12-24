'use client';
import
{
  DatePicker,
} from '@heroui/react'
import { I18nProvider } from '@react-aria/i18n'

export default function Home() {
  return (
    <section className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
      <I18nProvider locale={'fr-CH'}>
        <DatePicker
          label={'Date de début'}
          firstDayOfWeek={'mon'}
          granularity={'day'}
          isRequired={true}
          onKeyDown={e => e.preventDefault()} // Prevents manual input
        />
        <DatePicker
          isRequired={true}
          label={'Date de fin'}
          isDisabled={true}
          firstDayOfWeek={'mon'}
          granularity={'day'}
        />
      </I18nProvider>
    </section>
  );
}
