# Your Project's Title...
Your project's description...

## Environments
<<<<<<< HEAD
- Preview: https://main--{repo}--{owner}.aem.page/
- Live: https://main--{repo}--{owner}.aem.live/

## Documentation

Before using the aem-boilerplate, we recommand you to go through the documentation on [www.aem.live](https://www.aem.live/docs/) and [experienceleague.adobe.com](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/wysiwyg-authoring/authoring), more specifically:
1. [Getting Started](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/wysiwyg-authoring/edge-dev-getting-started), [Creating Blocks](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/wysiwyg-authoring/create-block), [Content Modelling](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/wysiwyg-authoring/content-modeling)
2. [The Anatomy of a Project](https://www.aem.live/developer/anatomy-of-a-project)
3. [Web Performance](https://www.aem.live/developer/keeping-it-100)
4. [Markup, Sections, Blocks, and Auto Blocking](https://www.aem.live/developer/markup-sections-blocks)

Furthremore, we encourage you to watch the recordings of any of our previous presentations or sessions:
- [Getting started with AEM Authoring and Edge Delivery Services](https://experienceleague.adobe.com/en/docs/events/experience-manager-gems-recordings/gems2024/aem-authoring-and-edge-delivery)
=======
- Preview: https://main--aem-boilerplate-forms--adobe-rnd.aem.page/
- Live: https://main--aem-boilerplate-forms--adobe-rnd.aem.live/

## Documentation
Before using the aem-boilerplate, we recommand you to go through the documentation on [www.aem.live](https://www.aem.live/docs/) and [experienceleague.adobe.com](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/wysiwyg-authoring/authoring), more specifically:

- [Getting Started Guide](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/wysiwyg-authoring/edge-dev-getting-started)
- [Creating Blocks](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/wysiwyg-authoring/create-block)
- [Content Modelling](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/wysiwyg-authoring/content-modeling)
- [Working with Tabular Data / Spreadsheets](https://experienceleague.adobe.com/en/docs/experience-manager-cloud-service/content/edge-delivery/wysiwyg-authoring/tabular-data)

Furthremore, we encourage you to watch the recordings of any of our previous presentations or sessions:
- [Getting started with AEM Forms Authoring and Edge Delivery Services](https://experienceleague.adobe.com/en/docs/events/experience-manager-gems-recordings/gems2024/edge-delivery-for-aem-forms)
>>>>>>> 07b9253 (Initial commit)

## Prerequisites

- nodejs 18.3.x or newer
- AEM Cloud Service release 2024.8 or newer (>= `17465`)

## Installation

```sh
npm i
```

## Linting

```sh
npm run lint
```

## Local development

<<<<<<< HEAD
1. Create a new repository based on the `aem-boilerplate` template
=======
1. Create a new repository based on the `aem-boilerplate` template and add a mountpoint in the `fstab.yaml`
>>>>>>> 07b9253 (Initial commit)
1. Add the [AEM Code Sync GitHub App](https://github.com/apps/aem-code-sync) to the repository
1. Install the [AEM CLI](https://github.com/adobe/helix-cli): `npm install -g @adobe/aem-cli`
1. Start AEM Proxy: `aem up` (opens your browser at `http://localhost:3000`)
1. Open the `{repo}` directory in your favorite IDE and start coding :)
<<<<<<< HEAD
=======

## Architecture

The Generative Form Builder follows a Model-View architecture where form definitions are created in **Form JSON** format and rendered using a runtime system.

### Architecture Diagram

```mermaid
flowchart TB
    Architect[AEM Forms Architect]
    FormJSON[Form Content in Form JSON]
    View[Form Block View<br/>HTML & Event Listeners]
    Model[AF Core Runtime Model<br/>Handles Logic of Forms]
    
    Styling[Styling]
    CustomComp[Custom Component]
    VisualRules[Visual Rules]
    CustomFunc[Custom Function]
    
    Architect --> FormJSON
    FormJSON --> View
    FormJSON --> Model
    
    Styling -.-> View
    CustomComp -.-> View
    VisualRules -.-> Model
    CustomFunc -.-> Model
    
    View <--> |Bidirectional Communication| Model
    
    style View fill:#90EE90
    style Model fill:#90EE90
    style Styling fill:#FFA07A
    style CustomComp fill:#FFA07A
    style VisualRules fill:#FFA07A
    style CustomFunc fill:#FFA07A
```

<details>
<summary>ASCII Diagram (click to expand)</summary>

```
                                ┌─────────────────┐
                                │  AEM Forms      │
                                │   Architect     │
                                └────────┬────────┘
                                         │
                                         ▼
                                ┌─────────────────┐
                                │  Form Content   │
                                │  in Form JSON   │
                                └────────┬────────┘
                                         │
                    ┌────────────────────┼────────────────────┐
                    ▼                    ▼                    ▼
         ┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐
         │     Styling      │──▶│  Form Block View │   │ Custom Component │
         │                  │   │                  │   │                  │
         └──────────────────┘   │ HTML & Event     │◀──┘──────────────────┘
                                │   Listeners      │
                                └────────┬─────────┘
                                         │
                                         │ Bidirectional
                                         │ Communication
                                         │
                                         ▼
                                ┌─────────────────────┐
                                │  AF Core Runtime    │
                                │      Model          │
                                │                     │
                                │ Handles Logic of    │
                                │      Forms          │
                                └──────────┬──────────┘
                                           ▲
                    ┌──────────────────────┼──────────────────────┐
                    │                      │                      │
         ┌──────────────────┐   ┌──────────────────┐   ┌──────────────────┐
         │  Visual Rules    │──▶│                  │◀──│ Custom Function  │
         │                  │   │                  │   │                  │
         └──────────────────┘   └──────────────────┘   └──────────────────┘
```

</details>

### How It Works

1. **Form Content in Form JSON**: The AEM Forms Architect creates form definitions using Form JSON format, which is a structured configuration that describes the form fields, layout, validation rules, and business logic.

2. **Form Block View** (Green): 
   - Renders the HTML markup for form components
   - Handles user interactions through event listeners
   - Updates the model when users interact with the form
   - Receives updates from the model and reflects changes in the UI
   - Can be enhanced with **custom components** and **styling**

3. **AF Core Runtime Model** (Green):
   - Manages the form state and data
   - Evaluates business logic defined via **visual rules** and **custom functions**
   - Handles form validation, calculations, and conditional logic
   - Communicates changes back to the view for rendering

4. **Extension Points** (Coral/Pink):
   - **Styling**: Custom CSS to control the visual appearance of forms
   - **Custom Components**: New field types and UI components
   - **Visual Rules**: Declarative business logic without code
   - **Custom Functions**: JavaScript functions for complex computations

### Communication Flow

The View and Model communicate bidirectionally:
- **View → Model**: User interactions (field changes, button clicks) update the model state
- **Model → View**: Business logic evaluation triggers UI updates (show/hide fields, update values, display errors)

This separation allows for clean architecture where presentation is decoupled from business logic.

## Custom Form Components

Create custom form components using the interactive scaffolder:

```sh
npm run create:custom-component
```

This will guide you through creating a new custom component with:
- Interactive prompts for component name and base type
- Automatic file generation (JS, CSS, JSON)
- Automatic integration in form block with mappings


## Updating Runtime Core

The AEM Forms runtime core libraries (`@aemforms/af-core` and `@aemforms/af-formatters`) power the form rendering and validation logic. These libraries are bundled into the project using Rollup to optimize performance and ensure compatibility.

### Update Process

1. **Find the Latest Version**
   - Navigate to the [af2-web-runtime repository](https://git.corp.adobe.com/livecycle/af2-web-runtime)
   - Check the commit history or releases for the latest versions of:
     - `@aemforms/af-core`
     - `@aemforms/af-formatters`
   - Note: Both packages should typically be updated to the same version number

2. **Update Package Dependencies**
   - Manually edit `package.json` in the `devDependencies` section
   - Update both packages to the same version:
     ```json
     "@aemforms/af-core": "x.xx.xxx",
     "@aemforms/af-formatters": "x.xx.xxx"
     ```

3. **Install Dependencies**
   ```sh
   npm install
   ```
   This will download the new versions from the npm registry.

4. **Bundle the Runtime**
   ```sh
   npm run update
   ```
   
   This command runs Rollup to bundle the updated libraries into `blocks/form/rules/model/`.

5. **Verify the Update**
   - Check that files in `blocks/form/rules/model/` have been updated
>>>>>>> 07b9253 (Initial commit)
