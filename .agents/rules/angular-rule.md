---
trigger: always_on
---

---
alwaysApply: true
---
# Angular Best Practices

This project adheres to modern Angular best practices, emphasizing maintainability, performance, accessibility, and scalability.

## TypeScript Best Practices

* **Strict Type Checking:** Always enable and adhere to strict type checking. This helps catch errors early and improves code quality.
* **Prefer Type Inference:** Allow TypeScript to infer types when they are obvious from the context. This reduces verbosity while maintaining type safety.
    * **Bad:**
        ```typescript
        let name: string = 'Angular';
        ```
    * **Good:**
        ```typescript
        let name = 'Angular';
        ```
* **Avoid `any`:** Do not use the `any` type unless absolutely necessary as it bypasses type checking. Prefer `unknown` when a type is uncertain and you need to handle it safely.

## Angular Best Practices

* **Standalone Components:** Always use standalone components, directives, and pipes. Avoid using `NgModules` for new features or refactoring existing ones.
* **Implicit Standalone:** When creating standalone components, you do not need to explicitly set `standalone: true` inside the `@Component`, `@Directive` and `@Pipe` decorators, as it is implied by default.
    * **Bad:**
        ```typescript
        @Component({
          standalone: true,
          // ...
        })
        export class MyComponent {}
        ```
    * **Good:**
        ```typescript
        @Component({
          // `standalone: true` is implied
          // ...
        })
        export class MyComponent {}
        ```
* **Signals for State Management:** Utilize Angular Signals for reactive state management within components and services.
* **Lazy Loading:** Implement lazy loading for feature routes to improve initial load times of your application.
* **NgOptimizedImage:** Use `NgOptimizedImage` for all static images to automatically optimize image loading and performance.
* **Host bindings:** Do NOT use the `@HostBinding` and `@HostListener` decorators. Put host bindings inside the `host` object of the `@Component` or `@Directive` decorator instead.

## Components

* **Single Responsibility:** Keep components small, focused, and responsible for a single piece of functionality.
* **`input()` and `output()` Functions:** Prefer `input()` and `output()` functions over the `@Input()` and `@Output()` decorators for defining component inputs and outputs.
    * **Old Decorator Syntax:**
        ```typescript
        @Input() userId!: string;
        @Output() userSelected = new EventEmitter<string>();
        ```
    * **New Function Syntax:**
        ```typescript
        import { input, output } from '@angular/core';

        // ...
        userId = input<string>('');
        userSelected = output<string>();
        ```
* **`computed()` for Derived State:** Use the `computed()` function from `@angular/core` for derived state based on signals.
* **`ChangeDetectionStrategy.OnPush`:** Always set `changeDetection: ChangeDetectionStrategy.OnPush` in the `@Component` decorator for performance benefits by reducing unnecessary change detection cycles.
* **Inline Templates:** Prefer inline templates (template: `...`) for small components to keep related code together. For larger templates, use external HTML files.
* **Reactive Forms:** Prefer Reactive forms over Template-driven forms for complex forms, validation, and dynamic controls due to their explicit, immutable, and synchronous nature.
* **No `ngClass` / `NgClass`:** Do not use the `ngClass` directive. Instead, use native `class` bindings for conditional styling.
    * **Bad:**
        ```html
        <section [ngClass]="{'active': isActive}"></section>
        ```
    * **Good:**
        ```html
        <section [class.active]="isActive"></section>
        <section [class]="{'active': isActive}"></section>
        <section [class]="myClasses"></section>
        ```
* **No `ngStyle` / `NgStyle`:** Do not use the `ngStyle` directive. Instead, use native `style` bindings for conditional inline styles.
    * **Bad:**
        ```html
        <section [ngStyle]="{'font-size': fontSize + 'px'}"></section>
        ```
    * **Good:**
        ```html
        <section [style.font-size.px]="fontSize"></section>
        <section [style]="myStyles"></section>
        ```

## State Management

* **Signals for Local State:** Use signals for managing local component state.
* **`computed()` for Derived State:** Leverage `computed()` for any state that can be derived from other signals.
* **Pure and Predictable Transformations:** Ensure state transformations are pure functions (no side effects) and predictable.
* **Signal value updates:** Do NOT use `mutate` on signals, use `update` or `set` instead.

## Templates

* **Simple Templates:** Keep templates as simple as possible, avoiding complex logic directly in the template. Delegate complex logic to the component's TypeScript code.
* **Native Control Flow:** Use the new built-in control flow syntax (`@if`, `@for`, `@switch`) instead of the older structural directives (`*ngIf`, `*ngFor`, `*ngSwitch`).
    * **Old Syntax:**
        ```html
        <section *ngIf="isVisible">Content</section>
        <section *ngFor="let item of items">{{ item }}</section>
        ```
    * **New Syntax:**
        ```html
        @if (isVisible) {
          <section>Content</section>
        }
        @for (item of items; track item.id) {
          <section>{{ item }}</section>
        }
        ```
* **Async Pipe:** Use the `async` pipe to handle observables in templates. This automatically subscribes and unsubscribes, preventing memory leaks.

## Services

* **Single Responsibility:** Design services around a single, well-defined responsibility.
* **`providedIn: 'root'`:** Use the `providedIn: 'root'` option when declaring injectable services to ensure they are singletons and tree-shakable.
* **`inject()` Function:** Prefer the `inject()` function over constructor injection when injecting dependencies, especially within `provide` functions, `computed` properties, or outside of constructor context.
    * **Old Constructor Injection:**
        ```typescript
        constructor(private myService: MyService) {}
        ```
    * **New `inject()` Function:**
        ```typescript
        import { inject } from '@angular/core';

        export class MyComponent {
          private myService = inject(MyService);
          // ...
        }
        ```

# PrimeNG Rules and Best Practices

## Rule: PrimeNG Module Imports
**Severity:** warning  
**Applies to:** TypeScript / Angular Modules

- ✅ Import only the PrimeNG modules you need.
- ⚠️ Avoid importing all modules globally.
- ✅ If multiple modules are reused, create a shared module exporting them.

**Example Good:**
```ts
import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';

@NgModule({
  imports: [ButtonModule, TableModule],
  exports: [ButtonModule, TableModule]
})
export class SharedPrimeModule {}
```
**Example Bad:**
```ts
Copiar código
import * as PrimeNG from 'primeng';
```

## Rule: PrimeNG Styles and Themes
**Severity:** `info`  
**Applies to:** `angular.json / SCSS`

✅ **Use official PrimeNG or PrimeOne themes**  
🚫 **Avoid overriding PrimeNG classes globally**  
⚠️ **Use `::ng-deep` only when no alternative exists**

**Example — Good**
```json
"styles": [
  "node_modules/primeng/resources/themes/lara-light-blue/theme.css",
  "node_modules/primeng/resources/primeng.min.css",
  "src/styles.scss"
]
```

**Example — Bad**
```scss
.p-button {
  border-radius: 0 !important;
}
```

---

## Rule: Component Structure
**Severity:** `info`  
**Applies to:** `HTML / Components`

✅ **Wrap repeated PrimeNG elements into reusable components**  
🚫 **Do not repeat large PrimeNG setups (like tables or dialogs)**

**Example — Good**
```html
<app-custom-table [data]="users"></app-custom-table>
```

---

## Rule: Performance Optimization
**Severity:** `high`  
**Applies to:** `TypeScript / HTML`

✅ **Use `ChangeDetectionStrategy.OnPush`**  
✅ **Always use `trackBy` for tables and lists**  
✅ **Enable pagination or virtual scroll for large datasets**

**Example — Good**
```ts
trackById(index: number, item: any) {
  return item.id;
}
```

---

## Rule: Forms Integration
**Severity:** `info`  
**Applies to:** `HTML / Forms`

✅ **Use Reactive Forms with PrimeNG inputs**  
✅ **Use `p-messages` or `p-message` for validation feedback**  
🚫 **Do not mix template-driven and reactive forms**

**Example — Good**
```html
<input pInputText formControlName="email" />
<p-message *ngIf="email.invalid" severity="error" text="Invalid email"></p-message>
```

---

## Rule: Event Handling
**Severity:** `info`  
**Applies to:** `TypeScript / HTML`

✅ **Use descriptive names for event handlers**  
🚫 **Avoid heavy logic inside PrimeNG event bindings**

**Example — Good**
```html
<p-button label="Guardar" (onClick)="onSave()"></p-button>
```

---

## Rule: Accessibility and UX
**Severity:** `info`  
**Applies to:** `HTML`

✅ **Add `aria-label`, `tooltip`, or `label` attributes to interactive elements**  
✅ **Use `p-toast` and `p-confirmDialog` for user feedback**  
🚫 **Avoid stacking multiple dialogs (`p-dialog`) simultaneously**

---

## Rule: Table (`p-table`) Best Practices
**Severity:** `high`  
**Applies to:** `HTML / TypeScript`

✅ **Always define columns via `pTemplate="header"` and `pTemplate="body"`**  
✅ **Use `[lazy]="true"` for server-side pagination**  
🚫 **Do not load more than 500 rows at once**

**Example — Good**
```html
<p-table [value]="products" [paginator]="true" [rows]="10">
  <ng-template pTemplate="header">
    <tr><th>Name</th><th>Price</th></tr>
  </ng-template>
  <ng-template pTemplate="body" let-product>
    <tr><td>{{ product.name }}</td><td>{{ product.price }}</td></tr>
  </ng-template>
</p-table>
```

---

## Rule: Global PrimeNG Config
**Severity:** `info`  
**Applies to:** `AppComponent`

✅ **Configure animations, ripple, and locale globally**

**Example**
```ts
constructor(private primengConfig: PrimeNGConfig) {
  this.primengConfig.ripple = true;
}
```

---

## Rule: General Maintenance
**Severity:** `info`

✅ **Keep PrimeNG version in sync with Angular version**  
✅ **Remove unused imports after refactors**  
✅ **Document advanced component configurations**  
🚫 **Avoid mixing Angular Material and PrimeNG in the same UI scope**

---

## Rule: Code Readability and Consistency
**Severity:** `low`  
**Applies to:** `All`

✅ **Follow Angular style guide**  
✅ **Maintain consistent naming conventions for PrimeNG components**  
✅ **Use consistent indentation and formatting**
