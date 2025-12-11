# Form Block Styling Context

## Overview

This document provides comprehensive guidance on styling Adaptive Forms Block components using CSS. The Adaptive Forms Block produces a consistent HTML structure for all form fields, making it easier to develop CSS selectors and apply consistent styling.

## Key Styling Principles

### 1. CSS File Location
- Default styles are located in `/blocks/form/form.css`
- This file provides comprehensive styling including support for multi-step wizard forms
- Emphasizes using custom CSS variables for easy customization and maintenance

### 2. Customization Approach
- Use the default `forms.css` as a base
- Modify it to customize the look and feel of form components
- The structure encourages organization and maintains consistent styles across forms

## CSS Structure Breakdown

### Global Variables (`:root` level)
```css
:root {
  --variable-name: value;
}
```
- Store values used throughout the stylesheet for consistency
- Define colors, font sizes, padding, and other properties
- Can declare custom variables or modify existing ones

### Universal Selector Styles
- The `*` selector applies styles to all components by default
- Sets `box-sizing` property to `border-box`

### Form Styling Sections
1. **Form components** - Input fields, text areas, checkboxes, radio buttons, file inputs
2. **Wizard styling** - Multi-step forms with step-by-step navigation
3. **Media queries** - Responsive styles for different screen sizes
4. **Miscellaneous** - Success/error messages, file upload areas, etc.

## HTML Structure Patterns

### General Components (Text, Number, Email, etc.)

**HTML Structure:**
```html
<div class="{Type}-wrapper field-{Name} field-wrapper" data-required={Required}>
   <label for="{FieldId}" class="field-label">First Name</label>
   <input type="{Type}" placeholder="{Placeholder}" maxlength="{Max}" id="{FieldId}" name="{Name}" aria-describedby="{FieldId}-description">
   <div class="field-description" aria-live="polite" id="{FieldId}-description">
      Hint - First name should be a minimum of 3 characters and a maximum of 10 characters.
   </div>
</div>
```

**Class Breakdown:**
- `{Type}-wrapper`: Identifies component by field type (e.g., `text-wrapper`, `number-wrapper`, `date-wrapper`)
- `field-{Name}`: Identifies component by name (alphanumeric, dashes normalized)
- `field-wrapper`: Generic class for all field wrappers
- `{FieldId}`: Unique identifier, automatically generated
- `{Required}`: Boolean indicating if field is required

**Example:**
```html
<div class="text-wrapper field-first-name field-wrapper" data-required="true">
  <label for="firstName" class="field-label">First Name</label>
  <input type="text" placeholder="Enter your first name" maxlength="50" id="firstName" name="firstName" aria-describedby="firstName-description">
  <div class="field-description" aria-live="polite" id="firstName-description">
    Please enter your legal first name.
  </div>
</div>
```

### Dropdown Component

**HTML Structure:**
```html
<div class="{Type}-wrapper field-{Name} field-wrapper" data-required={Required}>
   <label for="{FieldId}" class="field-label">Country</label>
   <select id="{FieldId}" name="{Name}">
      <option value="">Select</option>
      <option value="us">United States</option>
   </select>
   <div class="field-description" aria-live="polite" id="{FieldId}-description">
      Please select your country from the list.
   </div>
</div>
```

**Key Difference:** Uses `<select>` element instead of `<input>`

### Radio Button Group

**HTML Structure:**
```html
<fieldset class="radio-group-wrapper field-{Name} field-wrapper" data-required={Required}>
   <legend class="field-label">What is your favorite color?</legend>
   <% for each radio button %>
   <div class="radio-wrapper field-{Name}">
      <input type="radio" id="{FieldId}" name="{Name}" value="{Value}">
      <label for="{FieldId}" class="field-label">Red</label>
   </div>
   <% end for %>
   <div class="field-description" aria-live="polite" id="{FieldId}-description">
      Choose your preferred color.
   </div>
</fieldset>
```

**Key Points:**
- Uses `<fieldset>` to group radio buttons
- `<legend>` element for the group label
- Each option wrapped in its own `div` with class `radio-wrapper`

### Checkbox Group

**HTML Structure:**
```html
<fieldset class="checkbox-group-wrapper field-{Name} field-wrapper" data-required={Required}>
   <legend class="field-label">Choose your hobbies:</legend>
   <% for each checkbox %>
   <div class="checkbox-wrapper field-{Name}">
      <input type="checkbox" id="{FieldId}" name="{Name}" value="{Value}">
      <label for="{FieldId}" class="field-label">Reading</label>
   </div>
   <% end for %>
   <div class="field-description" aria-live="polite" id="{FieldId}-description">
      Select all that apply.
   </div>
</fieldset>
```

**Key Points:**
- Similar to radio group structure
- Uses `<fieldset>` and `<legend>`
- Type is "checkbox" instead of "radio"

### File Attachment Component

**HTML Structure:**
```html
<div id="{FieldId}" name="{Name}" class="file-wrapper field-{Name} field-wrapper" data-required={Required} data-max-file-size="2MB">
   <legend for="{FieldId}" class="field-label">File Attachment</legend>
   <div class="file-drag-area">
      <div class="file-dragIcon"></div>
      <div class="file-dragText">Drag and Drop To Upload</div>
      <button class="file-attachButton" type="button">Attach</button>
      <input type="file" multiple="" accept="audio/*, video/*, image/*, text/*, application/pdf" id="{FieldId}" name="{Name}" aria-describedby="{FieldId}-description">
   </div>
   <div class="field-description" aria-live="polite" id="{FieldId}-description">
      Please upload required documents.
   </div>
   <div class="files-list"></div>
</div>
```

**Key Points:**
- Uses `file-wrapper` class
- Contains drag-and-drop area with `file-drag-area` class
- `files-list` section populated dynamically via JavaScript
- Supports `data-max-file-size` attribute

## CSS Selector Strategies

### 1. Styling by Field Type

Target all fields of a specific type for consistent styling:

```css
/* Target all text input fields */
.text-wrapper input {
  border: 1px solid #ccc;
  padding: 8px;
  border-radius: 4px;
}

/* Target all number input fields */
.number-wrapper input {
  letter-spacing: 2px;
}

/* Target all email input fields */
.email-wrapper input {
  border: 2px solid blue;
}
```

### 2. Styling by Field Name

Target specific fields by their name for unique styling:

```css
/* Target specific field by name */
.field-first-name input {
  border: 1px solid #ccc;
  padding: 8px;
  border-radius: 4px;
}

/* Example: OTP field with letter spacing */
.field-otp input {
  letter-spacing: 2px;
}
```

### 3. Styling Field Wrappers

Target the entire field container:

```css
/* Target the wrapper div for text fields */
.text-wrapper {
  border: 1px solid #ccc;
  padding: 8px;
  border-radius: 4px;
}

/* Target specific field wrapper */
.field-{Name} {
  /* Styles for the entire field container */
}
```

**Caution:** Using `.field-{Name}` targets the entire container including label, input, and description. Use more specific selectors like `.field-{Name} input` to target just the input element.

### 4. Component-Specific Selectors

**Dropdown:**
```css
/* Style the select element */
.dropdown-wrapper select {
  /* Add your styles */
}
```

**Radio Buttons:**
```css
/* Target the entire radio group */
.radio-group-wrapper {
  /* Group styles */
}

/* Target individual radio button wrappers */
.radio-group-wrapper .radio-wrapper {
  /* Individual radio styles */
}

/* Target radio input elements */
.radio-group-wrapper input[type="radio"] {
  /* Input styles */
}

/* Target radio labels */
.radio-group-wrapper .field-label {
  /* Label styles */
}
```

**Checkbox Groups:**
```css
/* Target the entire checkbox group */
.checkbox-group-wrapper {
  /* Group styles */
}

/* Target individual checkbox wrappers */
.checkbox-group-wrapper .checkbox-wrapper {
  /* Individual checkbox styles */
}

/* Target checkbox input elements */
.checkbox-group-wrapper input[type="checkbox"] {
  /* Input styles */
}
```

**File Attachment:**
```css
/* Target entire file attachment component */
.file-wrapper {
  border: 1px solid #ccc;
  padding: 15px;
  border-radius: 4px;
  margin-bottom: 20px;
}

/* Target drag and drop area */
.file-wrapper .file-drag-area {
  background-color: #f0f0f0;
  border: 1px dashed #ddd;
  padding: 10px;
  text-align: center;
}

/* Hide default file input */
.file-wrapper input[type="file"] {
  display: none;
}

/* Target file list items (populated dynamically) */
.file-wrapper .files-list .file-description {
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
}

/* Target file name */
.file-wrapper .files-list .file-description .file-description-name {
  font-weight: bold;
}

/* Target file size */
.file-wrapper .files-list .file-description .file-description-size {
  font-size: 0.8em;
}

/* Target remove button */
.file-wrapper .files-list .file-description .file-description-remove {
  background-color: transparent;
  border: none;
  cursor: pointer;
}
```

## Common Styling Scenarios

### 1. Required Field Indicator

```css
/* Style all required fields */
.field-wrapper[data-required="true"] .field-label::after {
  content: " *";
  color: red;
}
```

### 2. Field Descriptions

```css
/* Style field descriptions */
.field-description {
  font-size: 0.9em;
  color: #666;
  margin-top: 4px;
}
```

### 3. Field Labels

```css
/* Style all field labels */
.field-label {
  font-weight: bold;
  margin-bottom: 4px;
  display: block;
}
```

### 4. Focus States

```css
/* Add focus styling to inputs */
.field-wrapper input:focus,
.field-wrapper select:focus {
  outline: 2px solid #007bff;
  border-color: #007bff;
}
```

### 5. Error States

```css
/* Style fields with errors */
.field-wrapper.field-error input {
  border-color: red;
}

.field-wrapper.field-error .field-label {
  color: red;
}
```

## Best Practices

### 1. Use CSS Variables
Define reusable values at the `:root` level:

```css
:root {
  --field-border-color: #ccc;
  --field-focus-color: #007bff;
  --field-padding: 8px;
  --field-border-radius: 4px;
}

.text-wrapper input {
  border: 1px solid var(--field-border-color);
  padding: var(--field-padding);
  border-radius: var(--field-border-radius);
}
```

### 2. Maintain Specificity Balance
- Use class selectors over element selectors when possible
- Avoid overly specific selectors that are hard to override
- Keep selectors as simple as needed

### 3. Consider Accessibility
- Ensure sufficient color contrast
- Maintain visible focus indicators
- Don't rely solely on color to convey information

### 4. Responsive Design
Use media queries to adjust styling for different screen sizes:

```css
@media (max-width: 768px) {
  .field-wrapper {
    padding: 10px;
  }
}
```

### 5. Consistency
- Apply consistent styling across similar field types
- Use the same spacing, colors, and patterns throughout the form

## Common CSS Properties for Forms

### Input Fields
- `border`: Border styling
- `padding`: Internal spacing
- `margin`: External spacing
- `border-radius`: Rounded corners
- `font-size`: Text size
- `color`: Text color
- `background-color`: Background color
- `width`: Field width
- `height`: Field height

### Layout
- `display`: Display type (block, flex, grid, etc.)
- `flex-direction`: Flex layout direction
- `gap`: Spacing between flex/grid items
- `align-items`: Vertical alignment in flex
- `justify-content`: Horizontal alignment in flex

### States
- `:focus`: When field is focused
- `:hover`: When mouse hovers over element
- `:disabled`: When field is disabled
- `:required`: When field is required
- `:valid` / `:invalid`: Validation states

## Field Type Reference

| Field Type | Class Pattern | Input Type |
|------------|---------------|------------|
| Text | `.text-wrapper` | `<input type="text">` |
| Number | `.number-wrapper` | `<input type="number">` |
| Email | `.email-wrapper` | `<input type="email">` |
| Password | `.password-wrapper` | `<input type="password">` |
| Date | `.date-wrapper` | `<input type="date">` |
| Tel | `.tel-wrapper` | `<input type="tel">` |
| Dropdown | `.dropdown-wrapper` | `<select>` |
| Radio Group | `.radio-group-wrapper` | `<fieldset>` with radio inputs |
| Checkbox Group | `.checkbox-group-wrapper` | `<fieldset>` with checkbox inputs |
| File Upload | `.file-wrapper` | `<input type="file">` |
| Textarea | `.textarea-wrapper` | `<textarea>` |

## Example: Complete Field Styling

```css
/* Text input field - complete styling */
.text-wrapper {
  margin-bottom: 20px;
}

.text-wrapper .field-label {
  display: block;
  font-weight: 600;
  margin-bottom: 8px;
  color: #333;
}

.text-wrapper input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 16px;
  transition: border-color 0.3s ease;
}

.text-wrapper input:focus {
  outline: none;
  border-color: #007bff;
  box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
}

.text-wrapper .field-description {
  margin-top: 6px;
  font-size: 14px;
  color: #666;
}

.text-wrapper[data-required="true"] .field-label::after {
  content: " *";
  color: #dc3545;
}
```

## Tips for LLM Assistance

When helping users style forms:

1. **Identify the component type** - Ask what type of field they want to style
2. **Determine scope** - Is it all fields of a type or a specific field by name?
3. **Use appropriate selectors** - Choose between `.{Type}-wrapper` and `.field-{Name}`
4. **Provide complete examples** - Show both the selector and properties
5. **Consider context** - Include wrapper, input, label, and description styling as needed
6. **Maintain consistency** - Suggest using CSS variables for reusable values
7. **Think responsive** - Suggest media queries when appropriate
8. **Preserve accessibility** - Always maintain focus states and color contrast

## Common User Requests & Solutions

### "Style all text inputs"
```css
.text-wrapper input {
  /* styles here */
}
```

### "Style a specific field by name (e.g., 'email')"
```css
.field-email input {
  /* styles here */
}
```

### "Make required fields show an asterisk"
```css
.field-wrapper[data-required="true"] .field-label::after {
  content: " *";
  color: red;
}
```

### "Style the entire form"
```css
.form-wrapper {
  /* form container styles */
}
```

### "Change dropdown appearance"
```css
.dropdown-wrapper select {
  /* select element styles */
}
```

### "Style file upload area"
```css
.file-wrapper .file-drag-area {
  /* drag area styles */
}
```

## Summary

The Adaptive Forms Block provides a consistent, semantic HTML structure that makes styling predictable and maintainable. By understanding the class naming patterns (`{Type}-wrapper`, `field-{Name}`, `field-wrapper`) and the component structures, you can create powerful CSS selectors to style forms efficiently.

Key takeaways:
- Use `/blocks/form/form.css` as your styling base
- Leverage CSS variables for consistency
- Choose selectors based on whether you're styling by type or by name
- Remember the structural differences between general inputs, dropdowns, radio/checkbox groups, and file attachments
- Maintain accessibility and responsiveness in all styling decisions


