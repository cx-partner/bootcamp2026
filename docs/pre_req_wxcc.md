# Partner Lab Tenant Capabilities & Pre-requisites

## Overview

Welcome to the 2026 Webex Contact Center Partner Bootcamp — an immersive, hands-on experience designed to equip you with the skills to design, build, and demonstrate next-generation customer journeys powered by AI.
Over two days, you will implement a complete, real-world use case end-to-end in your own lab tenant, leveraging the latest Webex Contact Center capabilities. 

The goal is to show how intelligent automation, deployed as a proactive front door, can resolve customer needs before they become inbound volume — dramatically reducing agent workload while delivering a faster, more consistent customer experience.

By the end of the Bootcamp, you will have built and tested a live, end-to-end solution spanning outbound campaign management, autonomous AI Agent design, real-time workflow orchestration, human escalation with AI Assist, and a fully instrumented agent desktop — ready to demo, ready to adapt, and ready to take to your customers.

The bootcamp is structured as a progressive, hands-on implementation, where each lab builds on the previous one to create a complete customer journey.

You will work within your own WxCC tenant (Gold Tenant or NFR demo/lab) to deploy a production-like scenario that combines all the capabilities mentioned above.

This section describes the capabilities and configuration that must be in place in your **Gold Tenant (GT)** or **NFR Demo/Lab tenant** before attending the Bootcamp. It covers both the general platform setup required for all labs and the specific AI and Campaign Manager SKUs required for the advanced use cases.

???+ warning "Contact us if any capability is missing"
    If your tenant is missing **any** of the features or capabilities described in this section, please contact **jucorral@cisco.com** before the Bootcamp with the following information:

    | Required Information | Description |
    | :--- | :--- |
    | **Partner Name** | Your company / partner organization name |
    | **Contact Person Email** | Your email address |
    | **Tenant Org ID** | Your Gold Tenant/NFR Demo lab Org_id, found in Control Hub → Account |
    | **Tenant Org Name** | The name of your WxCC tenant organization |
    | **Tenant Data Center** | e.g. US1, EU2, ANZ1... You can easily find it in the URL of your Agent Desktop app |
    | **Missing Functionality** | Describe the specific feature(s) not available |

    Do not wait until the day of the Bootcamp — provisioning requests may take time to process.

---

## Gold Tenant Capabilities

The Bootcamp labs require the following **advanced SKUs** to be provisioned and active in your Gold Tenant. These are in addition to the standard Webex Contact Center configuration detailed in the sections below.

### AI SKUs — Webex AI Agent & AI Assistant

Labs 2, 3 and 4 are built around **Webex AI Agent** (Autonomous) and **Webex AI Assistant** features. Both must be enabled in your tenant.

To verify availability:

- **AI Agent Studio**: accessible from Control Hub → Contact Center → Quick Links → **Webex AI Agent**. If the link is absent or access is denied, the AI Agent SKU is not provisioned.
- **AI Assistant**: accessible from Control Hub → Contact Center → **AI Features**. Lab 3 uses the **Generated Summaries**, **Real-time transcriptions** and **Real-time Assist** options on that page. If the page or those options are not available, the AI Assistant SKU is not provisioned.

    ???+ Note
        In some tenants this option may still appear under the older name **AI Assistant**.

???+ tip "How AI SKUs are provisioned on Partner Lab Tenants"
    For existing Webex Contact Center Partners, the legacy Gold Tenant has been replaced by an **NFR Demo/Lab** tenant. The NFR Demo/Lab is provided at a 100% discount and includes the following items: 

    - 10 Premium Concurrent Agent Licenses (includes 2 IVR ports per agent)
    - 2 Webex AI Agent Units
    - 2 Webex AI Assistant Units

    All partners with a registered **Gold Tenant** must complete the transition to the NFR Demo/Lab. The detailed instructions to complete this transition are provided in the [NFR Demo/Lab General Information](https://cisco.sharepoint.com/sites/WxCCPartnerEnablement/SitePages/NFR-Demo-Lab-Main.aspx) site.

    **For the purposes of this Bootcamp, completion of the NFR transition is not mandatory. If AI capabilities are not enabled in your tenant, please contact us using the instructions above to request temporary access to the necessary features.** 

    *Following the Bootcamp, if you have not yet completed the NFR transition in your Gold tenant, please ensure it is finalized to secure permanent access to the AI features.* 

#### URL crawling for Knowledge Base

We will leverage an upcoming enhancement to the Webex AI Agent Knowledge Base! Administrators will have the ability to add web URLs as knowledge base sources, making it easier than ever to incorporate website content.

???+ webex "Verify website content for Knowledge Base"

    ???+ inline end "URL Crawling for KB"

        <figure markdown>
        ![URL based Knowledge Base](./assets/prereq_URL_KB.png)
        </figure>

    This feature has been enabled for all the partners. 

    1. To verify this feature in your tenant, navigate to the **Webex AI Agent Studio**. 
    2. In the left navigation panel, go to **Knowledge**.
    3. Click on **[+ Create knowledge Base]** and give a dummy name to the KB. Click **[Create]**
    4. In the next window, you should see an option **Extract websites** to add web URLs as a source.

     **If you do not see this option in the Knowledge Base Sources menu, please contact us using the instructions above.**


#### MCP fulfillment

The autonomous AI agents now support Model Context Protocol (MCP) fulfillment actions. This allows AI agents to function as MCP clients that connect directly to remote MCP servers, thus eliminating the need for complex, custom-built API integrations.

???+ webex "Verify MCP availability in your tenant"

    ???+ inline end "MCP actions"

        <figure markdown>
        ![MCP actions](./assets/MCP%20actions.jpg)
        </figure>

    1. To verify that MCP actions is active in your tenant, log in to the **Webex AI Agent Studio** platform.

    2. Choose an **autonomous** AI agent in your dashboard. (If you don't have any, you can create a new dummy one).

    3. Navigate to the Actions tab and click **[+Add actions]**.

    4. In the Add actions pop-up, under Browse actions you should see the option  **Select available** (see picture).

    **If you do not see this option in the **Actions** menu, please contact us using the instructions above.**


### Campaign Manager

Lab 1 requires the **Webex Campaign Management** add-on module to be enabled in your WxCC organization. When this module is provisioned, you will have received an activation email similar to the one below:

???+ info "Campaign Manager activation email"
    ```
    Subject: Native Campaign Manager tenant ready for Org name = <OrgName>
    
    The Webex Campaign Management module has now been enabled for your WxCC org.

    You can access it at the following URL:
    https://campaignmanager.wxcc-<your-DC>.cisco.com/nextgen/login?orgId=<your-org-id>

    Org ID:   <your-org-id>
    Org Name: <your-org-name>
    ```

    If you have received this email, your Campaign Manager module is active. Navigate to the URL provided to confirm access. You should be able to access with your Control Hub admin credentials. 

For partners attending the Bootcamp that do not have the Native Campaign Manager feature enabled, we have requested the provisioning of the feature in their Gold Tenant. We provided the email of one of the attendees registered for the Bootcamp. To verify availability, check whether you received the activation email above, and confirm you can log in to the Campaign Manager portal. If you cannot access Campaign Manager from the provided URL contact us following the instructions above. 

> NOTE: If you don't find the activation email in your Inbox, check the spam or junk folder. The email is sent by a Cisco administrator

> NOTE: There is no cross launch link from Control Hub to the Campaign Manager portal when the feature is activated via feature-flag.

???+ tip "Additional Campaign Manager resources"
    The activation email contains also a few resources that provide a useful orientation to the Campaign Manager module:

    - **Official documentation**: [docs-campaign-for-contact-centers.webexcampaign.com](https://docs-campaign-for-contact-centers.webexcampaign.com/)
    - **Campaign Manager deep-dive playlist** (recommended for TSAs, SEs, and technical sellers): [Vidcast Playlist — Native Webex Campaign Management](https://app.vidcast.io/playlists/9dc8df9a-aad5-480e-bcf7-0cc57764e213) — 3 Vidcasts covering the full feature set of the add-on in detail.
   

### Email Digital Channel

Lab 2 requires a functional **Email digital channel** configured in Webex Connect to deliver messages to the customer. If you do not already have an email asset configured in your tenant, refer to the [Email Digital Channel setup guide](./pre_req_email_channel.md) included in this Bootcamp documentation.

---

## General Platform Pre-requisites

The following sections cover the baseline configuration that must be completed in your Gold Tenant / NFR Demo/lab for all attendees to be able to run the Bootcamp labs.

???+ warning "Naming convention recommendation"
    If attendees will be **sharing common resources** in the Gold Tenant, it is strongly recommended to define a naming convention for all per-attendee items (Teams, Entry Points, Flows, etc.) to avoid conflicts and confusion.

    Suggested convention: **prefix every item with a prefix that identifies the attendee**, for example the attendee's initials. Use the same prefix at the beginning of the name of everything you create in the labs (AI Agents, Knowledge Bases, Webex Connect services and flows, Queues, Entry Points...).

    *Example for John Doe:* `JD_Bootcamp_Team`, `JD_Bootcamp_Voice_EP`, etc.

    Use only letters, numbers and underscores in the prefix: Knowledge Base names do **not** accept hyphens.

    Working as a team on shared resources is also acceptable if preferred.

### Administration Access

Every Bootcamp attendee must have access to the platform with the correct administrative roles.

???+ webex "Configure Administration Privileges"

    Each attendee's user account in Control Hub must be configured with the following:

    - **Contact Center license**: assign the user an **Administrator** entitlement. This is set under the user's **Licenses** section in the **Summary** tab of their Control Hub profile.
    - **Control Hub administrator role**: enable **Full Admin** under Administrator roles in the user profile.
    - **Webex Connect administrator role**: enable at least **Full Access** with **Decryption Access** for every attendee under the **Teammates** page in the Webex Connect portal.
    - **Customer Administrator account (Lab 4)**: Lab 4 registers an Agentic App in the [Webex Developer Portal](https://developer.webex.com) and provisions it in Control Hub (**Agentic Apps**). This must be done with a **Customer Administrator** account of your organization. A Partner administrator account does not have access to the Agentic Apps configuration. Make sure the attendee can sign in to the Developer Portal with that same account.

        ???+ tip
            Decryption access is required for attendees to use the flow debugger and decrypt session logs in the AI Agent Studio — both of which are essential for troubleshooting during the labs.

### Basic Contact Center Setup

The following entities must be configured in Control Hub before the Bootcamp:

???+ webex "Configure Contact Center Entities"

    **1 — Bootcamp Site**

    A calling **Location** must exist in Control Hub for the Bootcamp. Without a location, phone numbers cannot be mapped to Entry Points. A single site shared by all attendees is sufficient.

    ???+ note
        The *Bootcamp Site* can be your tenant's default site (the labs refer to it as `Site-1`) or a new site created for the Bootcamp. If you create a new one, use it wherever the labs refer to `Site-1`.

    **2 — Attendee Teams**

    You can **pre-create** the Team for each attendee now, or skip this step and **create it as part of Lab 1** (Lab 1.1 - Configure a Team). If you pre-create it, use that Team in Lab 1 instead of creating a new one. Whichever you choose, the agent user in the next section needs a Team assigned before the labs that use agent logins.

    Create **one Team per attendee**. Each attendee uses an agent profile assigned to their own Team, so that call routing does not conflict with other attendees who may be using the same tenant.

    - Assign every Team to the *Bootcamp Site*.
    - Create each Team as **Agent Based**.


### Telephony Setup

???+ webex "Configure Telephony"

    The Bootcamp requires the following phone numbers (DNs) to be available in your tenant:

    - **One outdial DN per tenant**: used as the caller ID (Outdial ANI) of the outbound campaign calls in Lab 1.
    - **One inbound DN per attendee**: used by the inbound entry point that lets each attendee test the flow without waiting for the campaign (Lab 3).

    The mapping of these numbers (Outdial ANI and Entry Points) is done in the labs; you only need to have the numbers available.
    - Attendees will use their **own mobile device** to simulate the customer and receive outbound calls from the Contact Center during the labs.

    ???+ warning
        IMPORTANT: make sure your Location/Site in Control Hub has a Main Number assigned. **You will not be able to make or receive calls until this number is added!!!**

        Go to your **Location**, select the *Site* and go the **PSTN** tab. Assign a Main number in the **PSTN Configuration** section. 


### Users Setup

Every attendee requires an agent user role configured in Control Hub with the correct license and profile assignments.

???+ webex "Configure Agent Users"

    For each attendee's agent user account, apply the following settings under **Contact Center** → **Contact Center Users**:

    - **User Profile**: assign a **Premium Agent** user profile.
    - **Contact Center slider**: enabled.
    - **Site**: assign the *Bootcamp Site*.
    - **Teams**: assign the attendee's own Team (one Team per attendee). If you did not pre-create it, create the Team in Lab 1.1 and assign it to the agent then.
    - **Desktop profile**: assign an Agent profile.
    - **Multimedia profile**: assign `Default_Multimedia_Profile` (or equivalent).

    ???+ warning "Verify user activation status"
        Ensure all users are **activated** before the Bootcamp. Their status in Control Hub must have changed from *Not Verified* to **Active**. Unverified users cannot log in to the Agent Desktop.

### Basic Control Hub Settings

The following tenant-level settings must be verified and enabled:

???+ webex "Verify Control Hub Tenant Settings"

    **Digital Channels & Media Platform**

    - Confirm **Digital Channels** are enabled in your Gold Tenant.

        `Navigate to: Control Hub -> Contact Center -> Tenant Settings -> General and verify the Digital Channel service is enabled with Webex Connect`

    - Confirm the **Real-Time media service** is configured as the **Voice media platform**. This is mandatory for **WebRTC** and **Cisco Cloud Text-to-Speech** to function correctly.

        `Navigate to: Control Hub → Contact Center → General → Voice media platform`

    **End Call Button**

    - Enable the **End Call** button in the Agent Desktop to allow agents to terminate calls from the desktop.

        `Navigate to: Control Hub → Contact Center → Tenant Settings -> Desktop → Voice Features -> Enable End Call → Save`

## Auxiliary Applications

The Bootcamp use case relies on **Airtable** as its customer data backend — storing customer profiles, transaction history, and investment portfolio data that the AI Agent queries in real time during calls. Before starting the labs, you will need to set up your own Airtable base and populate it with the required table structure. Full setup instructions, field definitions, and sample data guidelines are provided in the [Airtable Database Setup](pre_req_airtable.md) section of this documentation.