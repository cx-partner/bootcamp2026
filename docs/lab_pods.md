# Cisco Lab Pods

!!! info "When is this page relevant?"
    The information on this page is only relevant if you chose **Borrow a Cisco lab** in the [Lab Prework](lab-prework.md) because you do not have your own lab tenant ready. If you are working in your own tenant, you can ignore this page.

A **Lab Pod** is a ready-to-use set of Webex Contact Center users in the shared Bootcamp tenant. If you do not have your own Webex Contact Center lab, you borrow a Pod for the labs.

!!! warning "Complete the Lab Prework first"
    You only get a Lab Pod after you complete the [Lab Prework](lab-prework.md) and choose **Borrow a Cisco lab**. The Prework assigns you a Pod number (**1 to 10**), creates your test customer record, and shows every login and password on its results page. Without it you have no Pod and no customer record. If you lose the page, open the Prework again and sign in with the same email to see your Pod details again.

## What you get

When the Prework finishes, you are provisioned with:

| Item | What it is |
| ---- | ---------- |
| **Pod number** | A number from 1 to 10, assigned only to you. It decides which agent and customer you use. |
| **Admin user** | Used for **Control Hub**, the **Campaign Manager portal** and the **Developer Portal**. The same admin user is shared by all Pods. |
| **Agent user** | Your own agent, used in the **Agent Desktop**. |
| **Team and Queue** | A Team (`POD#_Team`) and an inbound Queue (`POD#_Queue`) are already created for you. Your agent is assigned to them for inbound telephony. The names are on the Lab Prework results page. Do not create them again. |
| **Customer user** | Your own customer, used in the **Webex App** to make and receive calls. It has a Webex Calling number, which is shown in the Prework results. |
| **Airtable customer record** | Your test customer in the Webex Bank base (`CUST-00#`, where # is your Pod number), with its transactions and investment account. |
| **Airtable access token** | The personal access token and base ID of the Webex Bank Airtable base, needed in the labs. |

### Your users

Replace **#** with your Pod number. Passwords are not listed here. Copy them from the Lab Prework results page.

| User type | User ID | Password |
| --------- | ------- | -------- |
| Admin (shared by all Pods) | `bootcampfy26+admin@gmail.com` | Lab Prework results page |
| Agent | `bootcampfy26+agent#@gmail.com` | Lab Prework results page |
| Customer | `bootcampfy26+cust#@gmail.com` | Lab Prework results page |

All users in the Bootcamp tenant are assigned to a US location (Office) with US numbers.

## Which user for which tool

| Tool | Log in with | Notes |
| ---- | ----------- | ----- |
| [Control Hub](https://admin.webex.com) | Admin | Configure the tenant. |
| [Webex Campaign Manager portal](https://campaignmanager.wxcc-us1.cisco.com/nextgen/login?orgId=6745fd42-5c4d-40a1-8649-7a76acd9a38e) | Admin | Used in Lab 1. |
| Developer Portal | Admin | Open it when a lab asks for it. |
| Agent Desktop | Agent | Use **WebRTC** as the agent's voice option. |
| Webex App | Customer | Simulates your customer in all call scenarios. You can make and receive calls to and from US numbers, at no cost to your personal phone. |

> Your customer's Webex Calling number is your **Airtable customer's phone number**. It is how the AI Agent identifies you as the customer in the labs.

## Shared resources in the tenant

- **Outdial ANI:** use the existing **BootcampOutdialANI** in Lab 1. You **do not need to create another outdial ANI**.
- **Webex Connect email asset:** use **bcampfy26@gmail.com** as your Webex Connect email asset to send email communications to your customer.

> The agents might not have the *Contact Center* flag enabled in their profile. Enabling this flag lets you assign the agent to a Site and a Team.

## Airtable

You do **not** create your own Airtable base. You use the **Webex Bank** base and the customer record that the Lab Prework created for you:

- Your customer ID is `CUST-00#` (`#` is your Pod number).
- The Lab Prework results page shows the Webex Bank Airtable **base ID** and **personal access token**. Keep them at hand, because the labs ask for them.
- You can review or edit your customer record from the Lab Prework page.

## Naming convention

???+ warning "Rule: use a prefix on everything you create"
    The Bootcamp tenant is shared, and items from earlier bootcamps may still exist in it. **Put your prefix at the start of the name of every item you create**: queues, flows, teams, sites, campaigns, assets, AI agents, entry points, and so on.

    Do **not** use a bare `POD#_` prefix. Items with that prefix may already exist from previous executions. Use this prefix instead:

    **`ME26_POD#_`**

    Examples for Pod 4: `ME26_POD4_Collections_Queue`, `ME26_POD4_Outbound_Flow`, `ME26_POD4_Debt_Campaign`.

    Items that are already created for you, such as your Team and Queue, use the shorter `POD#_` names. Only the items **you create** use the `ME26_POD#_` prefix.

    Before you create an item, search for your prefix to check you are not reusing a name. Only edit items that carry your own prefix.
