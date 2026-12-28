# How a Hush sensor runs on Google Kubernetes Engine

**25 minutes · Beginner · Systems**

**Goal:** Explain who creates the cluster, who registers the sensor, and what evidence shows the sensor observed a workload. You can complete this exercise on paper. The cluster, node names, times and events below are fictional.

## 1. Read a deployment plan (5 minutes)

A platform team already has a staging cluster on **Google Kubernetes Engine (GKE)**. A cluster is a group of worker machines called **nodes**. Kubernetes schedules **Pods** onto those nodes. A Pod runs one or more containers created from software images.

Someone says, “We deploy with Terraform.” Ask which provider the plan uses. A provider is a plug-in that sends requests to a particular API. One Terraform configuration can use several.

| If the plan includes | What changes when applied | Where to check |
| --- | --- | --- |
| `google_container_cluster` | Google Cloud creates or updates a GKE cluster. The example team can reuse its existing cluster. | Google Cloud cluster details |
| `hush_deployment` with `kind = "k8s"` | Hush registers a Kubernetes deployment in the Hush tenant. | The matching record in Hush |
| `helm_release` for the Hush sensor | The Helm provider installs or updates the named chart release in the target cluster. Teams can also install a release with Helm directly. | Release details, Kubernetes resources and Pod readiness |

Read this excerpt from a hypothetical configuration. It assumes the Hush provider is already configured. Say aloud which row of the table it represents.

```hcl
resource "hush_deployment" "pilot" {
  name     = "staging-pilot"
  env_type = "dev"
  kind     = "k8s"
}
```

`terraform init` prepares the directory and installs providers. `terraform plan` previews changes. `terraform apply` makes the approved changes. Terraform state connects a block such as `hush_deployment.pilot` to its remote object. State and saved plans can contain credential values. A healthy runtime needs its own evidence. [Hush provider README](https://pkg.go.dev/github.com/hushsecurity/terraform-provider-hush#section-readme) · [Terraform workflow](https://developer.hashicorp.com/terraform/intro/core-workflow) · [Terraform sensitive data](https://developer.hashicorp.com/terraform/language/manage-sensitive-data)

## 2. Follow one sensor to one node (5 minutes)

A **Helm chart** packages Kubernetes templates and configurable values. The platform team selects a chart version, target cluster and namespace, then configures authentication for the registered deployment. A namespace groups the release’s resources. The sensor’s **DaemonSet** tells Kubernetes to keep one sensor Pod on each eligible node. Installing the chart in a namespace does not by itself limit the sensor’s visibility to the applications in that namespace. [Hush chart and components](https://github.com/hushsecurity/helm-charts) · [Sensor DaemonSet](https://github.com/hushsecurity/helm-charts/blob/main/charts/hush-sensor/templates/daemonset.yaml) · [Kubernetes DaemonSets](https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/)

**Predict the counts.** The app has a Kubernetes Deployment with two replicas. The sensor covers three eligible nodes. A fourth eligible node joins. Once the cluster settles, how many app Pods and sensor Pods would you expect if application scaling stays fixed?

<details>
<summary>Check the prediction</summary>

Two app Pods and four sensor Pods. The app’s replica count stays at two. The DaemonSet controller responds to the new eligible node, even after the Terraform command has finished.

</details>

**A real compatibility question.** The sensor template requests host process visibility and the chart defaults to privileged mode. Google restricts these features on Autopilot. Ask Hush which chart version, GKE mode and node configuration it supports for the proposed pilot. A generic app running on Autopilot establishes that the app runs there. [Sensor defaults](https://github.com/hushsecurity/helm-charts/blob/main/charts/hush-sensor/values.yaml) · [Google’s Autopilot security controls](https://docs.cloud.google.com/kubernetes-engine/docs/concepts/autopilot-security)

## 3. Diagnose the handoff (10 minutes)

The platform team wants Security to see a known staging worker use a test identity. The agreed observation window for this exercise is 10:00–10:15. All evidence is simulated.

| Time | Evidence |
| --- | --- |
| 09:50 | Terraform applied one change. Hush shows the deployment named `staging-pilot`. |
| 09:55 | Helm reports an installed sensor release. Its DaemonSet shows three desired Pods, three current, two ready. |
| 10:05 | The worker on node C made a scheduled request with the test identity. |
| 10:10 | Security cannot yet find the expected workload activity in Hush. |

1. What can you tell the platform lead at 09:50?
2. What is one read-only check that could connect the missing event to node C? What result would weaken that explanation?
3. What evidence would you want at the end of the window before recommending expansion?

<details>
<summary>Compare your diagnosis</summary>

1. The Hush API accepted a deployment record. The plan described no Kubernetes installation.
2. In the intended cluster context, inspect node placement and Pod readiness. For an example install namespace of `hush-pilot`, use `kubectl get daemonsets -n hush-pilot` and `kubectl get pods -n hush-pilot -o wide`. If C hosts the unready sensor, that supports a coverage hypothesis. If C’s sensor was ready during the test, check deployment mapping, reporting, supported activity and ingestion timing. Readiness alone does not prove delivery.
3. Match the intended nodes to ready sensor Pods, then find the expected workload, identity and time in the correct Hush deployment. If a gap persisted, record it and repeat the agreed activity after it is resolved. Missing telemetry cannot establish inactivity or justify revocation.

</details>

## 4. Teach it back (5 minutes)

A buyer asks, “If we already use Terraform and Kubernetes, what would my team actually do?” Answer in three sentences. Name the change Platform owns, the evidence Security owns and one compatibility question. Then explain why three ready Pods can still coexist with zero observed test events.

**Completion check.** You can identify which API received a change, predict the DaemonSet count and name an observable success criterion for one workload. Tomorrow, repeat the explanation with four eligible nodes and one unready sensor. What can you still conclude about the other three?

**Real customer reference.** Hush reports that WRITER paired a GKE runtime sensor with integrations while migrating secrets to Infisical. The team used usage evidence to decide which duplicate credentials still mattered. The case study leaves the cluster mode unspecified. [WRITER case study](https://www.hush.security/case-studies/provable-by-default-how-writer-closed-the-book-on-its-move-to-infisical/)

**For more practice.** Compare the [Academy’s Terraform plan-review exercise](infrastructure-as-code-plan-review.md) and [Kubernetes workload guide](kubernetes-platform-engineering.md). In [Google’s GKE quickstart](https://docs.cloud.google.com/kubernetes-engine/docs/quickstarts/create-cluster-using-terraform), read `cluster.tf` and `app.tf` and name the receiving API for each resource. Reading is free. Running the optional cloud lab creates billable resources and requires its cleanup steps.
