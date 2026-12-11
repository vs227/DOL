# Database Schema Design (PostgreSQL + Prisma — Phase 4 Implementation)

## Core Entities

### 1. `BrandSettings`
Centralized runtime configuration for company name, tagline, legal name, address, contact email, phone, announcement bar text, and SEO defaults.

### 2. `Category`
- `id`, `slug`, `name`, `description`, `imageUrl`, `sortOrder`, `isPublished`
- Relations: `products[]`

### 3. `Product`
- `id`, `slug`, `name`, `botanicalName`, `hsCode`, `categoryId`, `isFlagship`, `isPublished`
- `shortDescription`, `editorialOverview`, `originRegions` (string[])
- `availableForms` (enum/array: `WHOLE`, `GROUND`, `CRUSHED`, `GRANULATED`, `PROCESSED`, `CUSTOMIZED`, `BLEND`)
- `specificationsSchema` (JSONB — product-specific technical parameters: e.g., Curcumin %, Mesh Size, Moisture %, ASTA Colour, SHU, Piperine %, Bulk Density, Volatile Oil %)
- `packagingOptions` (JSONB — e.g., 25kg/50kg PP bags, multi-wall Kraft paper bags, jumbo FIBC totes)
- `applications` (string[])
- `heroImageUrl`, `galleryImages` (string[])
- `seoTitle`, `seoDescription`, `createdAt`, `updatedAt`

### 4. `RfqEnquiry` & `RfqLineItem`
- `RfqEnquiry`:
  - `id`, `referenceNumber` (unique, e.g., `RFQ-2026-0001`)
  - `status` (`NEW`, `UNDER_REVIEW`, `QUOTED`, `ARCHIVED`)
  - `companyName`, `businessWebsite`, `businessEmail`, `contactPerson`, `contactNumber`
  - `destinationCountry`, `destinationPort`, `preferredIncoterms`, `expectedDeliverySchedule`
  - `requiredDocuments` (string[]), `additionalRequirements`
  - `idempotencyKey` (unique — duplicate submission prevention)
  - `createdAt`, `updatedAt`
- `RfqLineItem`:
  - `id`, `rfqId`, `productId` (nullable for custom spices), `productName`, `productForm`
  - `quantityMt` (Decimal), `technicalRequirements` (JSONB), `processingRequirements`, `packagingPreference`

### 5. `SampleRequest`
- `id`, `referenceNumber` (e.g., `SMP-2026-0001`), `status`
- `companyName`, `businessEmail`, `contactPerson`, `contactNumber`, `shippingAddress`, `country`
- `productsRequested` (JSONB), `targetSpecs`, `courierPreference`, `purposeNotes`
- `idempotencyKey`, `createdAt`

### 6. `ContactEnquiry`
- `id`, `referenceNumber`, `companyName`, `email`, `phone`, `subject`, `message`, `status`, `createdAt`

### 7. `Document` (Quality & Compliance Centre)
- `id`, `title`, `category` (`SPEC_SHEET`, `COA_TEMPLATE`, `LAB_REPORT`, `CERTIFICATE`, `EXPORT_GUIDE`)
- `productId` (optional), `fileUrl`, `fileSize`, `isPublic`, `uploadedById`, `createdAt`

### 8. `PageContent` & `AdminUser` & `AuditLog`
- `PageContent`: CMS blocks for editable homepage/corporate copy and FAQ items.
- `AdminUser`: `id`, `email`, `passwordHash`, `role` (`SUPER_ADMIN`, `CONTENT_EDITOR`), `lastLoginAt`.
- `AuditLog`: `id`, `adminUserId`, `action`, `entityType`, `entityId`, `metadata`, `createdAt`.
