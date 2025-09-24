'use client';

import { Checkbox } from '@radix-ui/themes';
import type { CheckboxInputProps } from './CheckboxInput.types';

export default function CheckboxInput({ input: { name, key, id, formId, errorId, valid, defaultChecked } }: CheckboxInputProps) {
	return (
		<Checkbox
			id={id}
			form={formId}
			key={key}
			defaultChecked={defaultChecked}
			name={name}
			aria-invalid={!valid || undefined}
			aria-describedby={!valid ? errorId : undefined}
		/>
	);
}
