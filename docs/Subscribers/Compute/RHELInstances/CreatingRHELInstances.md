---
sidebar_position: 1
---
# Creating RHEL Instances

Create a RHEL instance to deploy a virtual machine for running RHEL-based applications and workloads in the cloud. During creation, you configure the required compute, storage, networking, and other settings to provision an instance that meets your workload requirements.

To create a RHEL instance, follow these steps:

1. Navigate to **Compute > RHEL Instances**. The following screen appears: 
   ![RHEL Instance List](img/rhelinstancelist.png)
2. Click the **New RHEL Instance** button. The following screen appears: 
   ![Availability Zone](img/rhelnewaz.png) 
   ![Compute Pack](img/computepacknew.png)
   ![Root Disk](img/rootdiskrhelnew.png)
   ![Cost Summary](img/estimatecost.png)
3. Select an Availability Zone, which is the geographical region where your Instance deploys.
4. Select a VPC or VNF network from the **Select Network Destination** dropdown, and select the appropriate tier listed in network.
5. Select an OS Image for your instance, or choose a customized image from **[My Images](/docs/Subscribers/ToolsandUtilities/ManagingCustomTemplatesandImages)**.
6. Select a compute pack from the list.
7. Select a **Root Disk** for your instance from the available options or choose **Custom Disk** to define the size. Adjust the disk size as required, and click **Select Pack** to confirm.
8. **Choose an Authentication Method**: 
    - **Use SSH key pair**: To view all the SSH key pairs present in your account, click the **Use SSH key pair** option. If your account doesn’t have any SSH key pair, then you can click the **Generate a new key pair** option or upload the key pair by clicking the **Upload a key pair** option. 
    - **Use Default Password**: On selecting **Use Default Password**, the system automatically generates a password for the instance. You can view or copy this password from the instance details page after creation and use it to log in.
    - **Use Custom Password**: On selecting **Use Custom Password**, you are required to enter and confirm your own password. This password is used to access the instance after it is created. Ensure the password meets the required security criteria.
9. Enter the instance name in **Name Your RHEL Instance**.
10. Select the **I have read and agreed to the End User License Agreement and Privacy Policy** option, and then click **Buy Hourly** or **Buy Monthly** button. The following screen appears.
![Discount Code](img/rheldiscountcode.png)
11. Click **Apply** button to avail the available discount, then click **Confirm** button to complete the purchase.






