# Deploying to Vercel

This guide explains how to deploy the application to Vercel.

## Prerequisites

- A Vercel account.
- The Vercel CLI installed on your local machine.

## Steps

1.  **Login to Vercel:**
    ```bash
    vercel login
    ```

2.  **Link the project:**
    Navigate to the `packages/web` directory and run the following command:
    ```bash
    vercel link
    ```
    This will link your local project to a Vercel project. If you haven't created a project on Vercel yet, it will guide you through the process.

3.  **Deploy:**
    To deploy the application, run the following command from the `packages/web` directory:
    ```bash
    vercel --prod
    ```
    This will create a production deployment. If you want to create a preview deployment, you can run `vercel`.

4.  **Set environment variables:**
    If your application requires environment variables, you can set them in the Vercel project settings.

## Continuous Deployment

Vercel can be configured to automatically deploy the application whenever you push changes to your Git repository. To set this up, you need to connect your Git repository to your Vercel project. You can do this in the Vercel project settings.
