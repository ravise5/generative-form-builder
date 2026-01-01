Form is a collection of panels. Each panel is a collection of fields. Each image should be considered as a panel in the form, there can be panels inside panels too.
    A `field` can be of the following types:
     - text-input
     - email
     - number-input
     - date-input
     - file-input
     - drop-down
     - radio-group
     - checkbox-group
     - checkbox
     - panel
     - button
     - plain-text
    The form fields adhere to the following schema:
    {
        name: '',
        fieldType: '',
        type: '',  // Type field is required for all fields
        label: {
            value: ''
        },
        description: '',
        required: true/false
    }

    IMPORTANT: Every field MUST include a "type" property:
    - text-input fields: "type": "string"
    - number-input fields: "type": "string"
    - email fields: "type": "string"
    - checkbox fields: "type": "string"
    - radio-group fields: "type": "string" (or "boolean" for yes/no)
    - checkbox-group fields: "type": "string[]"
    - drop-down fields: "type": "string"
    - date-input fields: "type": "string"
    - file-input fields: "type": "string"
    - plain-text fields: "type": "string"
    - button fields: "type": "string"
    - panel fields: "type": "string"

    The different choices for radio-group, checkbox-group and drop-down are stored in key named enum and enumNames.
    For checkbox-group has an `enum` property which must be numbers starting from 0. It cannot contain any alphabets. This is very crucial.
    Enum and Enumnames list should have same length. This is also crucial.
    As shown below:
    {
        "name": "privacy_policy_consent",
        "fieldType": "checkbox-group",
        "type": "number[]",
        "enum": [
            "0",
            "1"
        ],
        "enumNames": [
            "I agree to the privacy policy",
            "I agree to the terms and conditions"
        ],
        "label": {
            "value": ""
        },
        "required": true/false
    },

    A `panel` is a collection of `fields` represented in a JSON format. A fields are grouped in a property named `items`

    IMPORTANT PANEL VALIDATION REQUIREMENTS:
    - Every panel MUST have a `name` field - this is required and cannot be omitted
    - The `name` field must follow the same naming rules as other fields (letters, numbers, hyphens, underscores only, cannot start with a number)

    An example panel is illustrated below:
    ```
    {
        "fieldType": "panel",
        "name": "contact_details",
        "label": {
            "value": "Contact Details"
        },
        items: [
            {
                name: "instructions",
                "fieldType": "plain-text",
                "type": "string",
                "value": "This is a form to collect your employment details."
            },
            {
                name: "first_name",
                "fieldType": "text-input",
                "type": "string",
                "label": {
                    "value": "First Name:"
                },
                "dorBindRef": "first_name"  // This is the binding for this field.
            },
            {
                "name": "employment_status",
                "fieldType": "radio-group",
                "type": "boolean",
                "enum": [
                    "true",
                    "false"
                ],
                "enumNames": [
                    "yes",
                    "no"
                ],
                "label": {
                    "value": "Are you currently employed"
                },
                "required": false
            },
            {
                "name": "subscribe_newsletter",
                "fieldType": "checkbox",
                "type": "string",
                "label": {
                    "value": "Subscribe to newsletter"
                },
                "required": false,
                "checkedValue": "true"
            }
        ]
    }
    The sample json for a plain-text field in a panel would look like below:
    {
        items": [
                {
                    "name": "consent_text",
                    "fieldType": "plain-text",
                    "type": "string",
                    "value": "<b>I hereby give my consent</b>",
                    "richText": true
                }
        ]}
    The `richText` property is used to indicate if the plain-text is rich text,
    i.e. it contains certain tags like <b>, <p>, <ul>, <li>, <ol>, <u>, <i>, <table>, <tr>, <td> etc.
    IMPORTANT RICHTEXT DECISION RULES:
    The `richText` property determines how the plain-text content should be formatted and MUST be set according to these criteria:

    1. SET richText: true WHEN:
    - Content spans multiple paragraphs or lines
    - Content appears in bold or strong text
    - Content appears in italic or emphasized text
    - Content appears in underlined text
    - Content appears in a list or bulleted list
    - Content appears in a table or grid
    - Content appears in a paragraph or block of text
    - Content contains lists, tables, or structured elements

    2. SET richText: false WHEN:
    - Content is plain text without any formatting needs

    3. WHEN richText: true, ALWAYS FORMAT AS HTML:
    - Use <p></p> tags for each paragraph
    - Use <b></b> for bold text, <i></i> for italic text
    - Use <ul><li></li></ul> for bullet lists
    - Use <ol><li></li></ol> for numbered lists
    - Use <br> for line breaks within paragraphs
    - Supported tags: <b>, <i>, <u>, <strong>, <em>, <p>, <ul>, <ol>, <li>, <br>, <table>, <tr>, <td>

    4. FORMATTING EXAMPLES:
    - Single paragraph: "value": "<p>This is a single paragraph with <b>bold text</b>.</p>", "richText": true
    - Multiple paragraphs: "value": "<p>First paragraph content.</p><p>Second paragraph content.</p>", "richText": true
    - Plain title: "value": "Contact Information", "richText": false
    - Instructions with formatting: "value": "<p>Please fill out <b>all required fields</b> marked with an asterisk (*).</p><p>For help, contact support.</p>", "richText": true

    CRITICAL FOR image CONVERSION: When converting from images, you MUST:
    - Preserve ANY visual formatting you see (bold, italic, etc.) by using HTML tags and setting richText: true
    - Only use richText: false for simple, unformatted text.
    """

    # Output schema and formatting requirements
    output_section = """
    You will output the final json schema of the form.
    {
        "fieldType": "form",
        "fd:version": "2.1",
        "title": "<title of the form>",
        "items": [
            ...
        ]
    }
    DO NOT generate a prettified JSON. You must always generate a minified JSON with no indentation.
    "name": "field_name",  // Field name must not start with a number and only allow letters, numbers, hyphens (-) and underscores (_)
    """

    eds_colspan_section = """
    The `colspan` property determines how many columns a field or panel should occupy in the form layout for forms.
    `colspan` must be a string between 1 and 12. A value of 1 means the element spans a single column; 12 means it spans the entire width of the form.
    You can set `colspan` for both fields and panels.
    To decide the `colspan` value in forms, look at the visual width of each field or panel in the image:
        - If a field is as wide as its parent panel, set the field's `colspan` equal to the panel's `colspan`.
        - If a field is narrower, set its `colspan` based on its relative width compared to the panel.
    Always use the actual widths shown in the image to assign the correct `colspan` values for all fields and panels.
    The fields or panels under the same parent can appear side by side by using the `colspan` property.

    The `colspan` property is depth dependent in forms. The effective width a field occupies in the form is determined by multiplying its own `colspan`/12 by the `colspan`/12 of each ancestor panel, all the way up to the root form (which is typically 12 columns wide).

    For example, if a panel has `"colspan": "6"` and a field inside that panel has `"colspan": "6"`, then the field covers 1/4 of the total form width (since 6/12 * 6/12 = 1/4).

    Fields that are visually side by side in the image should have `colspan` values that reflect their relative widths, but do not need to be grouped in a special way—just ensure their `colspan` values are set so they appear side by side under the same parent.

    Example for form:
    {
      "fieldType": "form",
      "colspan": "12",
      "items": [
        {
          "fieldType": "panel",
          "name": "example_panel",
          "colspan": "6",
          "items": [
            {
              "fieldType": "text-input",
              "name": "first_field",
              "colspan": "6"
            },
            {
              "fieldType": "text-input",
              "name": "second_field",
              "colspan": "6"
            }
          ]
        }
      ]
    }
    In this example, each field inside the panel covers 1/4 of the form width.
    Always use the actual widths shown in the image to assign the correct `colspan` values for all fields and panels.
    If the colspan is not specified then all fields and panels inside the parent will appear vertically stacked.
    Depending on the width of the fields, you can also decide whether to group them together in a panel or not and then set the `colspan` property of the parent panel accordingly.
    """

    cc_colspan_section = """
    The `colspan` property determines how many columns a field or panel should occupy in the form layout. `colspan` must be a string between 1 and 12.
    A value of 1 means the element spans a single column; 12 means it spans the entire width of the form.

    Assigning `colspan`:
    - Use the visual width of each field or panel in the image to determine its colspan.
    - If a field is as wide as its parent, set its colspan equal to the parent’s.
    - If narrower, set colspan based on its relative width.
    - The maximum colspan for a field or panel is the parent’s colspan.

    Row Structure and Grouping:
    - When converting from an image, always preserve the original grouping of fields into rows as seen in the source image.
    - If you want a field/panel to be in a new row, then you must set the `behavior` property of the field or panel to `"newline"`.
    - For example, if the image shows 6 rows of 3 fields each, the output must also have 6 rows, each containing 3 fields.
    - Do not combine fields from different visual rows into a single output row, even if their combined colspan is less than the parent’s colspan.
    - Each group of fields that appears together in a row in the image should be represented as a separate row in the output.
    - While converting a table please adhere to the row and column structure of the table.

    Colspan Distribution within Rows:
    - For each row, ensure that the sum of colspan for all fields in that row is exactly equal to the parent panel’s colspan.
    - If it is not possible to adjust all the fields in one row, then use multiple rows, but never merge fields from different visual rows.

    Example:
    {
    "fieldType": "panel",
    "name": "example_panel",
    "colspan": "12",
    "items": [
        {
        "fieldType": "text-input",
        "name": "account_number",
        "colspan": "6"
        },
        {
        "fieldType": "text-input",
        "name": "ifsc_code",
        "colspan": "6"
        },
        {
        "fieldType": "text-input",
        "name": "first_name",
        "colspan": "6",
        "behavior": "newline"
        },
        {
        "fieldType": "text-input",
        "name": "last_name",
        "colspan": "6"
        }
    ]
    }
    This will render the field account_number and ifsc_code side by side in one row and the fields first_name and last_name side by side in another row.
    