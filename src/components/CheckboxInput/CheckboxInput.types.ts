/**
 * Types and utility functions for the CheckboxInput component.
 *
 * @packageDocumentation
 */

/**
 * Represents the props for the CheckboxInput component.
 *
 * @remarks
 * The `input` property contains configuration for the checkbox input element.
 * The optional `styles` property allows custom styling.
 *
 * @property input - Configuration object for the checkbox input.
 * @property styles - Optional styles configuration.
 */
export interface CheckboxInputProps {
	input: CheckboxInputConfig;
	styles?: CheckboxInputStyles;
}

/**
 * Specifies validation rules for the CheckboxInput component.
 *
 * @remarks
 * Only the `required` validation is supported for checkboxes.
 *
 * @property min - Not applicable for checkboxes.
 * @property max - Not applicable for checkboxes.
 * @property required - Indicates if the checkbox is required.
 *
 * @example
 * ```ts
 * const validations: CheckboxInputValidations = { required: true };
 * ```
 */
export interface CheckboxInputValidations {
	min?: never;
	max?: never;
	required?: boolean;
}

/**
 * Configuration options for a CheckboxInput element.
 *
 * @remarks
 * This interface defines all necessary properties to render and manage a checkbox input.
 *
 * @property id - The unique identifier for the checkbox input element.
 * @property formId - The identifier of the form the checkbox belongs to.
 * @property errorId - The identifier for the error message element.
 * @property name - The name attribute for the checkbox input.
 * @property key - React key for list rendering.
 * @property defaultChecked - Initial checked state of the checkbox.
 * @property valid - Indicates if the input is valid (affects aria attributes).
 *
 * @example
 * ```ts
 * const config: CheckboxInputConfig = {
 *   id: 'acceptTerms',
 *   formId: 'signupForm',
 *   errorId: 'acceptTermsError',
 *   name: 'terms',
 *   key: 'checkbox-1',
 *   defaultChecked: false,
 *   valid: true
 * };
 * ```
 */
export interface CheckboxInputConfig {
	id: string;
	formId: string;
	errorId: string;
	name: string;
	key: string;
	defaultChecked?: boolean;
	valid: boolean;
}

/**
 * Represents custom styles for the CheckboxInput component.
 *
 * @remarks
 * The `styles` property should be a string containing CSS class names or inline styles.
 *
 * @property styles - CSS class names or inline styles for the checkbox input.
 *
 * @example
 * ```ts
 * const customStyles: CheckboxInputStyles = { styles: 'my-checkbox-class' };
 * ```
 */
export interface CheckboxInputStyles {
	styles: string;
}
