import assert from "node:assert";
import type { TextlintRuleOptions } from "@textlint/types";
import { createLinter, loadTextlintrc } from "textlint";
import TextLintTester from "textlint-tester";
import rule from "../../src/rules/ai-tech-writing-guideline";

const tester = new TextLintTester();

tester.run("ai-tech-writing-guideline", rule, {
    valid: [
        // 良いテクニカルライティングの例
        {
            text: "ユーザーは設定を変更します。この操作により、アプリケーションのパフォーマンスが向上します。",
            options: { enableDocumentAnalysis: false }
        },
        {
            text: "応答時間は50ms未満になります。処理速度は従来比200%向上しました。",
            options: { enableDocumentAnalysis: false }
        },
        {
            text: "システムがデータを検証します。エラーが発生した場合、ログファイルに記録されます。",
            options: { enableDocumentAnalysis: false }
        },
        // 自然な箇条書きの導入例
        {
            text: "Vueのリアクティビティシステムは確かに便利ですが、その仕組みの見えにくさが気になります。\nたとえば、次のような点が見えにくいと感じます。\n\n- refとreactiveの使い分けが最初は分からない。",
            options: { enableDocumentAnalysis: false }
        },
        {
            text: "JSXはJavaScriptの中でUIを記述するため、プログラマーにとって理解しやすいです。\nたとえば、JSXの次のような点がわかりやすいと思っています。\n\n- 条件分岐やループは通常のJavaScriptの記法",
            options: { enableDocumentAnalysis: false }
        },
        // 自然な接続表現の例
        {
            text: "モダンフレームワークには多くの利点があります。たとえば、次のような点が挙げられます。\n\n- パフォーマンスの最適化\n- 開発効率の向上",
            options: { enableDocumentAnalysis: false }
        },
        {
            text: "データベース設計では重要な要素を考慮します。具体的には、以下の要素を検討します。\n\n- 正規化\n- インデックス設計",
            options: { enableDocumentAnalysis: false }
        },
        {
            text: "パフォーマンス改善の手法を紹介します。以下にその手法を示します。\n\n- コード最適化\n- キャッシュ活用",
            options: { enableDocumentAnalysis: false }
        }
    ],
    invalid: [
        // 冗長性の問題
        {
            text: "まず最初に設定ファイルを開きます。",
            options: { enableDocumentAnalysis: false },
            errors: [
                {
                    message:
                        "【簡潔性】冗長表現が検出されました。「まず最初に」→「まず」または「最初に」への簡潔化を検討してください。"
                }
            ]
        },
        {
            text: "この機能を使用することができます。",
            options: { enableDocumentAnalysis: false },
            errors: [
                {
                    message:
                        "【簡潔性】冗長な助動詞表現が検出されました。「できます」または「します」への簡潔化を検討してください。"
                }
            ]
        },
        // 明確性の問題（能動態・動詞）
        {
            text: "データの変更を行います。",
            options: { enableDocumentAnalysis: false },
            errors: [
                {
                    message:
                        "【明確性】名詞化された表現が検出されました。「を変更する」のような直接的な動詞表現を検討してください。"
                }
            ]
        },
        // 具体性の問題
        {
            text: "高速なパフォーマンスを実現します。",
            options: { enableDocumentAnalysis: false },
            errors: [
                {
                    message:
                        "【具体性】抽象的な性能表現が検出されました。具体的な数値基準の提示を検討してください（例：「50ms未満の応答時間」）。"
                }
            ]
        },
        {
            text: "大幅に向上します。",
            options: { enableDocumentAnalysis: false },
            errors: [
                {
                    message:
                        "【具体性】定量化されていない変化表現が検出されました。具体的な数値や割合の提示を検討してください。"
                }
            ]
        },
        // 一貫性の問題
        {
            text: "ユーザーがログインし、クライアントが設定を変更します。",
            options: { enableDocumentAnalysis: false },
            errors: [
                {
                    message:
                        "【一貫性】同一対象を指す用語の混在が検出されました。文書全体で統一した用語の使用を検討してください。"
                }
            ]
        },
        {
            text: "設定画面を開き、設定ページでオプションを変更します。",
            options: { enableDocumentAnalysis: false },
            errors: [
                {
                    message:
                        "【一貫性】機能名称の表記揺れが検出されました。プロジェクト内で統一した名称の使用を検討してください。"
                }
            ]
        },
        // 受動態の問題
        {
            text: "データがサーバーによって処理されます。",
            options: { enableDocumentAnalysis: false },
            errors: [
                {
                    message:
                        "【明確性】受動態表現が検出されました。「○○が△△を実行する」のような能動態への変更を検討してください。"
                }
            ]
        },
        {
            text: "移行が担当者によって実施されました。",
            options: { enableDocumentAnalysis: false },
            errors: [
                {
                    message:
                        "【明確性】受動態表現が検出されました。「○○が△△を実行する」のような能動態への変更を検討してください。"
                }
            ]
        },
        {
            text: "処理がシステムによって実行されます。",
            options: { enableDocumentAnalysis: false },
            errors: [
                {
                    message:
                        "【明確性】受動態表現が検出されました。「システムが○○を実行する」のような能動態への変更を検討してください。"
                }
            ]
        },
        // 構造化の問題（コロン関連パターンは no-ai-colon-continuation ルールに移行）
        // 構造化の問題（接続表現と句点の組み合わせ）
        {
            text: "モダンフレームワークには多くの利点があります。例えば。\n\n- パフォーマンスの最適化\n- 開発効率の向上",
            options: { enableDocumentAnalysis: false },
            errors: [
                {
                    message:
                        "【構造化】接続表現と句点で終わる文の直後の箇条書きは機械的な印象を与える可能性があります。「たとえば、次のような点があります。」のような自然な導入文を検討してください。"
                }
            ]
        },
        {
            text: "データベース設計では重要な要素を考慮します。具体的には。\n\n- 正規化\n- インデックス設計",
            options: { enableDocumentAnalysis: false },
            errors: [
                {
                    message:
                        "【構造化】接続表現と句点で終わる文の直後の箇条書きは機械的な印象を与える可能性があります。「たとえば、次のような点があります。」のような自然な導入文を検討してください。"
                }
            ]
        },
        {
            text: "パフォーマンス改善の手法を紹介します。以下。\n\n- コード最適化\n- キャッシュ活用",
            options: { enableDocumentAnalysis: false },
            errors: [
                {
                    message:
                        "【構造化】接続表現と句点で終わる文の直後の箇条書きは機械的な印象を与える可能性があります。「たとえば、次のような点があります。」のような自然な導入文を検討してください。"
                }
            ]
        },
        // 複数の問題が同時に存在する場合
        {
            text: "まず最初に高速なパフォーマンスの実装を実施することができます。",
            options: { enableDocumentAnalysis: false },
            errors: [
                {
                    message:
                        "【簡潔性】冗長表現が検出されました。「まず最初に」→「まず」または「最初に」への簡潔化を検討してください。"
                },
                {
                    message:
                        "【具体性】抽象的な性能表現が検出されました。具体的な数値基準の提示を検討してください（例：「50ms未満の応答時間」）。"
                },
                {
                    message: "【明確性】二重の名詞化表現が検出されました。「を実装する」への簡潔化を検討してください。"
                },
                {
                    message:
                        "【簡潔性】冗長な助動詞表現が検出されました。「できます」または「します」への簡潔化を検討してください。"
                }
            ]
        }
    ]
});

describe("ai-tech-writing-guideline severity", () => {
    // 3箇所すべての report()（文書構造・段落ガイダンス・文書品質分析）を発火させる入力
    const sampleText = "まず最初に設定ファイルを開きます。例えば。\n\n- 項目";
    const expectedPrefixes = ["【構造化】", "【簡潔性】", "【テクニカルライティング品質分析】"];

    const lintWithOptions = async (options: TextlintRuleOptions | boolean) => {
        // プロジェクトルートの .textlintrc を読み込まずビルトインプラグインのみ取得する
        const baseDescriptor = await loadTextlintrc({ configFilePath: "__nonexistent__" });
        const linter = createLinter({
            descriptor: baseDescriptor.shallowMerge({
                rules: [
                    {
                        ruleId: "ai-tech-writing-guideline",
                        rule,
                        options
                    }
                ],
                filterRules: []
            })
        });
        return linter.lintText(sampleText, "test.md");
    };

    const assertAllReportsHaveSeverity = (
        messages: { message: string; severity: number }[],
        expectedSeverity: number
    ) => {
        assert.strictEqual(messages.length, 3);
        for (const prefix of expectedPrefixes) {
            assert.ok(
                messages.some((m) => m.message.startsWith(prefix)),
                `Expected a report starting with ${prefix}`
            );
        }
        for (const message of messages) {
            assert.strictEqual(message.severity, expectedSeverity);
        }
    };

    it("ルール設定で severity: 'info' (3) を指定できる", async () => {
        const result = await lintWithOptions({ severity: "info" });
        assertAllReportsHaveSeverity(result.messages, 3);
    });

    it("ルール設定で severity: 'warning' (1) に上書きできる", async () => {
        const result = await lintWithOptions({ severity: "warning" });
        assertAllReportsHaveSeverity(result.messages, 1);
    });

    it("ルール設定で severity: 'error' (2) に上書きできる", async () => {
        const result = await lintWithOptions({ severity: "error" });
        assertAllReportsHaveSeverity(result.messages, 2);
    });

    it("severity 未指定時は既定の info (3) で報告される", async () => {
        const result = await lintWithOptions(true);
        assertAllReportsHaveSeverity(result.messages, 3);
    });

    it("severity 以外のオプションだけを指定した場合も info (3) で報告される", async () => {
        const result = await lintWithOptions({ allows: ["許可したいテキスト"] });
        assertAllReportsHaveSeverity(result.messages, 3);
    });
});
