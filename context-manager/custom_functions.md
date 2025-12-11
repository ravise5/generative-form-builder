# Custom Functions

Custom functions help forms developers define custom business logic in forms.
A custom function is usually triggered on certain form events like `click`, `initialize`, `change`. 

## Create custom function

- Custom functions need to be defined inside `blocks/form/functions.js`.
- Always create custom functions that are reusable.
- NEVER Use DOM APIs inside any custom functions. 
- Every custom function gets passed a `globals` scope object as the last argument.
- The `globals` object is the primary interface for interacting with the form runtime in custom functions.It provides access to the form state, current field context, event data, and utility functions.

### Understanding the Globals Object

```js
const globals = {
    form: Object,      // Reference to the entire form model
    field: Object,     // Reference to the current field that triggered the function
    event: Object,     // Reference to the event object that triggered the function
    functions: Object  // Collection of utility functions for form manipulation
}
```

### Available Functions: `globals.functions`

The `functions` object contains utility methods for manipulating form state and behavior:

#### 1. `setProperty(target, payload)`
**Purpose:** Set one or more properties on a target field

**Parameters:**
- `target` (Object): The field object on which to set properties
- `payload` (Object): Key-value pairs of properties to set (e.g., `{value: "new value", visible: true}`)

**Returns:** Empty object `{}`

**Example:** `globals.functions.setProperty(someField, {value: "John", enabled: true})`

---

#### 2. `reset(target)` ⚠️ DEPRECATED
**Purpose:** Reset a field or entire form to its initial state  
**Status:** Deprecated - use `dispatchEvent` instead

**Parameters:**
- `target` (Object, optional): Field to reset. If not provided, entire form is reset

**Returns:** Empty object `{}`

**Example:** `globals.functions.reset(globals.field)`

---

#### 3. `validate(target)`
**Purpose:** Trigger validation on a field or entire form

**Parameters:**
- `target` (Object, optional): Field to validate. If not provided, entire form is validated

**Returns:** Array of validation error objects

**Example:** `const errors = globals.functions.validate(globals.form)`

---

#### 4. `importData(inputData, qualifiedName)`
**Purpose:** Import data into the form, replacing existing values

**Parameters:**
- `inputData` (Object): Data object to import into the form
- `qualifiedName` (String, optional): Qualified name of the container to import data into. If not specified, imports to entire form

**Returns:** Empty object `{}`

**Example:** `globals.functions.importData({firstName: "Jane", lastName: "Doe"})`

---

#### 5. `exportData()`
**Purpose:** Export current form data

**Parameters:** None

**Returns:** Form data object containing all field values

**Example:** `const formData = globals.functions.exportData()`

---

#### 6. `submitForm(payload, validateForm, contentType)`
**Purpose:** Submit form data to configured endpoint

**Parameters:**
- `payload` (Object): Form data to submit
- `validateForm` (Boolean, optional): Whether to validate before submitting. Default: `true`
- `contentType` (String, optional): Content type for submission. Default: `'multipart/form-data'`
  - Supported values: `'application/json'`, `'multipart/form-data'`, `'application/x-www-form-urlencoded'`

**Returns:** Empty object `{}`

**Example:** `globals.functions.submitForm(formData, true, 'application/json')`

---

#### 7. `markFieldAsInvalid(fieldIdentifier, validationMessage, option)`
**Purpose:** Manually mark a field as invalid with a custom validation message

**Parameters:**
- `fieldIdentifier` (String): Identifier for the target field
- `validationMessage` (String): Error message to display
- `option` (Object, optional): Field resolution strategy. Default: `{useId: true}`
  - Supported values: `{useId: true}`, `{useDataRef: true}`, `{useQualifiedName: true}`

**Returns:** `void`

**Example:** `globals.functions.markFieldAsInvalid('email', 'Email already exists', {useId: true})`

---

#### 8. `setFocus(target, focusOption)`
**Purpose:** Set focus to a specific field or panel

**Parameters:**
- `target` (Object, optional): Field or panel to focus. If not provided, focuses the field that triggered the rule
- `focusOption` (String, optional): Navigation option within a panel
  - Supported values: `'nextItem'`, `'previousItem'`

**Returns:** `void`

**Behavior:**
- When target is a panel + focusOption specified: Navigation is restricted to that panel
- When target is a field + focusOption specified: Navigation happens in the parent panel of that field

**Example:** `globals.functions.setFocus(nextField, 'nextItem')`

---

#### 9. `dispatchEvent(target, eventName, payload, dispatch)`
**Purpose:** Trigger a custom event on a field or form

**Parameters:**
- `target` (Object, optional): Field to trigger event on. If not provided, event is triggered on entire form
- `eventName` (String): Name of the event to trigger (e.g., 'click', 'change', 'custom')
- `payload` (Object): Data to pass with the event
- `dispatch` (Boolean): Whether to dispatch the event

**Returns:** `void`

**Example:** `globals.functions.dispatchEvent(globals.field, 'change', {newValue: "test"}, true)`


