# Timestamps of the source material

The `.tex` files in this folder are the LaTeX sources of the AI-generated manuscripts. Each one comes with an [OpenTimestamps](https://opentimestamps.org) proof (`.ots`). The proof shows that the file existed, byte for byte, no later than the time recorded in the Bitcoin blockchain.

| Source | Timestamp proof | SHA-256 of the source |
| --- | --- | --- |
| `Boltzmann-singularity-focusing.tex` | `Boltzmann-singularity-focusing.tex.ots` | `024251aff57f0c211d5713ca4295a90455dc6842b9562cfbab604a6f0f362f33` |
| `Boltzmann-singularity-fluid.tex` | `Boltzmann-singularity-fluid.tex.ots` | `adf5b09cfa0fe437456c5cbe2ce10ac07ccbc268df34d1a74a224f267ca88466` |
| `Boltzmann-singularity-periodic.tex` | `Boltzmann-singularity-periodic.tex.ots` | `af699056705f8068a5e413969c618ca3e7fdd5c37d68b38788c5f67f11ffa076` |
| `Boltzmann-singularity-cutoff-soft-focusing.tex` | `Boltzmann-singularity-cutoff-soft-focusing.tex.ots` | `33554e2ce42ea25c55f1d18bf68d3eb9fb01dac119b23d13b0d42f192ca6a181` |
| `Boltzmann-singularity-focusing-noncutoff.tex` | `Boltzmann-singularity-focusing-noncutoff.tex.ots` | `12dae119e98f5fbf5086b88f1044c4767a08b8ba66828679755f1e99b402a98d` |
| `Landau-Coulomb-focusing-v2.tex` | `Landau-Coulomb-focusing-v2.tex.ots` | `91fb5a2268674beb1dd3e7f6475f72e108050040b27cc582be81ed4885ea710d` |

Only the LaTeX sources are timestamped, not the PDFs.

Download both files with the links on the website. Do not copy and paste the LaTeX source: a single changed character, space or line ending gives a different file, and the verification fails.

## In the browser

1. Open [opentimestamps.org](https://opentimestamps.org) and go to **Stamp & Verify**.
2. Drop the `.ots` proof onto the field "Drop here a file to stamp OR an .ots proof file to verify".
3. Drop the matching `.tex` file onto the field "Drop here the stamped file".

The page computes the hash in your browser and shows the Bitcoin block and the date that attest the existence of the file.

## On the command line

Install the official client and run the verification in the folder that contains both files:

```bash
pip install opentimestamps-client
```

```bash
ots verify Boltzmann-singularity-focusing.tex.ots
```

The client checks that the hash of `Boltzmann-singularity-focusing.tex` matches the proof and follows the proof to the Bitcoin blockchain. It then prints a line such as `Success! Bitcoin block … attests existence as of …`.

For the last step the client asks a Bitcoin node for the block header. Without a local node, run

```bash
ots --no-bitcoin verify Boltzmann-singularity-focusing.tex.ots
```

which prints the block height and the Merkle root that the proof commits to. Compare this Merkle root with the one of that block in any block explorer.

To compare the hash by hand:

```bash
ots info Boltzmann-singularity-focusing.tex.ots
```

```bash
sha256sum Boltzmann-singularity-focusing.tex
```

On macOS use `shasum -a 256` instead of `sha256sum`. The first line of `ots info` gives the file hash recorded in the proof; it must equal the output of `sha256sum` and the table above.

## Pending timestamps

A new timestamp is first recorded by the OpenTimestamps calendar servers. It is confirmed in a Bitcoin block after a few hours. Until then the proof only contains pending attestations, and both the website and `ots verify` report the timestamp as pending.

Running

```bash
ots upgrade Boltzmann-singularity-focusing.tex.ots
```

after confirmation adds the Bitcoin attestation to the proof itself, so that later verification no longer depends on the calendar servers.
