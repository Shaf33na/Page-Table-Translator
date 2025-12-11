# **App Name**: PageTblSim

## Core Features:

- Logical Address Input: Accept up to 10 logical address inputs from the user.
- Page Size Selection: Allow the user to select a page size of either 512 bytes or 1KB.
- Frame Count Input: Accept the number of physical frames from the user, limiting the input to between 4 and 6 frames.
- Page Table Mapping: Allow the user to manually enter the page table mapping, indicating which frames each page is mapped to or marking a page as not loaded (-1).
- Address Translation: Translate logical addresses to physical addresses based on the provided page table, page size, and frame count.
- Page Fault Detection: Detect and indicate when a page fault occurs, i.e. when a requested page is not loaded into a frame.
- Report Generation Tool: Use AI to generate a detailed report that organizes all of the calculations, page tables, settings, and translations done by the app, and give insight to any memory-related issues with proposed solutions. This can function as a debugging tool.

## Style Guidelines:

- Primary color: Light purple (#A78BFA), suggesting technical precision and creativity. 
- Background color: Very light purple (#F5F3FF), providing a subtle contrast that remains easy on the eyes.
- Accent color: Soft blue (#A5D8FF) for interactive elements, highlighting the functional components and interactive zones.
- Body and headline font: 'Inter', sans-serif, for clear, modern readability
- Code font: 'Source Code Pro', monospace, for displaying the code.
- Use minimalist icons to represent memory concepts, such as pages, frames, and address locations.
- Use subtle animations to illustrate address translation steps.